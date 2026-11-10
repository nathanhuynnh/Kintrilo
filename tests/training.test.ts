import assert from 'node:assert/strict';
import test from 'node:test';
import { routines } from '../src/data/catalog';
import { clearRest, creditedDays, finishSession, initialState, localDay, openReward, pauseSession, restSecondsRemaining, resumeSession, setExerciseRest, startRest, startSession, streak, toggleCompletedSet, validSet, volume, weekKey, weeklyCount } from '../src/domain/training';
import { State } from '../src/domain/types';

function complete(state: State, date: Date): State {
  const active = startSession(routines[0]!, date);
  active.exercises[0]!.sets[0] = { id: 'test-set', weight: '20', reps: '10', done: true };
  return finishSession({ ...state, active }, date);
}
test('a session requires a completed valid set; zero weight is allowed', () => {
  const state = { ...initialState(), active: startSession(routines[0]!) };
  assert.equal(finishSession(state), state);
  assert.equal(validSet({ id: '1', weight: '0', reps: '10', done: false }), true);
  for (const [weight, reps] of [['', '10'], ['-1', '10'], ['20', '1.5'], ['NaN', '10'], ['20', '0']]) {
    assert.equal(validSet({ id: '1', weight: weight!, reps: reps!, done: false }), false);
  }
});
test('finishing is idempotent and only completed sets contribute volume', () => {
  const state = complete(initialState(), new Date(2026, 9, 27, 12));
  assert.equal(state.history.length, 1);
  assert.equal(state.active, null);
  assert.equal(volume(state.history[0]!), 200);
  assert.equal(finishSession(state), state);
  const retry = { ...state, active: state.history[0]! };
  assert.equal(finishSession(retry).history.length, 1);
});
test('multiple sessions in a day grant only one daily credit', () => {
  const date = new Date(2026, 9, 27, 12);
  const state = complete(complete(initialState(), date), date);
  assert.equal(state.history.length, 2);
  assert.equal(creditedDays(state), 1);
  assert.equal(weeklyCount(state, date), 1);
});
test('weeks begin on local Monday, including Sunday and year boundaries', () => {
  assert.equal(weekKey(new Date(2026, 9, 25, 12)), '2026-10-19');
  assert.equal(weekKey(new Date(2026, 9, 26, 12)), '2026-10-26');
  assert.equal(weekKey(new Date(2027, 0, 1, 12)), '2026-12-28');
  assert.equal(localDay(new Date(2026, 9, 27, 1)), '2026-10-27');
});
test('rest days and an incomplete current week preserve the previous streak', () => {
  let state = initialState();
  for (const day of [12, 14, 16, 19, 21, 23]) state = complete(state, new Date(2026, 9, day, 12));
  assert.equal(streak(state, new Date(2026, 9, 27, 12)), 2);
  assert.equal(streak(state, new Date(2026, 10, 3, 12)), 0);
});
test('five distinct days unlock one reward; repeated opening cannot duplicate it', () => {
  let state = initialState();
  assert.equal(openReward(state), state);
  for (const day of [19, 20, 21, 22, 23]) state = complete(state, new Date(2026, 9, day, 12));
  const opened = openReward(state);
  assert.equal(opened.inventory.length, 1);
  assert.equal(opened.inventory[0]!.name, 'First light');
  assert.equal(openReward(opened), opened);
});
test('rest time survives a saved snapshot and expires without finishing the workout', () => {
  const started = new Date('2026-10-27T12:00:00.000Z');
  const state = startRest({ ...initialState(), active: startSession(routines[0]!, started) }, 90, started);
  const restored: State = JSON.parse(JSON.stringify(state));
  assert.equal(restSecondsRemaining(restored.active!, new Date('2026-10-27T12:00:30.000Z')), 60);
  assert.equal(restSecondsRemaining(restored.active!, new Date('2026-10-27T12:02:00.000Z')), 0);
  assert.equal(restored.active?.status, 'running');
  assert.equal(restored.history.length, 0);
  assert.equal(restSecondsRemaining(clearRest(restored).active!, started), null);
});
test('pause freezes a rest countdown; resume uses the remaining time once', () => {
  const started = new Date('2026-10-27T12:00:00.000Z');
  const resting = startRest({ ...initialState(), active: startSession(routines[0]!, started) }, 90, started);
  const paused = pauseSession(resting, new Date('2026-10-27T12:00:30.000Z'));
  assert.equal(paused.active?.status, 'paused');
  assert.equal(restSecondsRemaining(paused.active!, new Date('2026-10-27T13:00:00.000Z')), 60);
  assert.equal(pauseSession(paused), paused);
  assert.equal(finishSession(paused), paused);
  const restored: State = JSON.parse(JSON.stringify(paused));
  const resumed = resumeSession(restored, new Date('2026-10-27T13:00:00.000Z'));
  assert.equal(restSecondsRemaining(resumed.active!, new Date('2026-10-27T13:00:30.000Z')), 30);
  assert.equal(resumeSession(resumed), resumed);
  resumed.active!.exercises[0]!.sets[0] = { id: 'completed-set', weight: '20', reps: '10', done: true };
  const completed = finishSession(resumed, new Date('2026-10-27T13:00:30.000Z'));
  assert.equal(completed.active, null);
  assert.equal(completed.history[0]?.status, 'completed');
  assert.equal(restSecondsRemaining(completed.history[0]!), null);
});
test('older active sessions without status can be paused and resumed', () => {
  const active = startSession(routines[0]!);
  delete active.status;
  const state = { ...initialState(), active };
  assert.equal(pauseSession(state).active?.status, 'paused');
  assert.equal(resumeSession(pauseSession(state)).active?.status, 'running');
});
test('completing a set starts configured rest and saves its setting for the next session', () => {
  const now = new Date('2026-10-27T12:00:00.000Z');
  let state: State = { ...initialState(), active: startSession(routines[0]!, now) };
  const exercise = state.active!.exercises[0]!;
  state = setExerciseRest(state, exercise.exerciseId, 45);
  const set = state.active!.exercises[0]!.sets[0]!;
  set.weight = '20'; set.reps = '10';
  state = toggleCompletedSet(state, exercise.exerciseId, set.id, now);
  assert.equal(restSecondsRemaining(state.active!, now), 45);
  assert.equal(state.routines[0]?.restSecondsByExercise?.[exercise.exerciseId], 45);
  assert.equal(startSession(state.routines[0]!).exercises[0]?.restSeconds, 45);
  const restored: State = JSON.parse(JSON.stringify(state));
  assert.equal(restSecondsRemaining(restored.active!, new Date('2026-10-27T12:00:20.000Z')), 25);
  const unchecked = toggleCompletedSet(restored, exercise.exerciseId, set.id, now);
  assert.equal(unchecked.active?.exercises[0]?.sets[0]?.done, false);
  assert.equal(unchecked.active?.restUntil, restored.active?.restUntil);
});
test('invalid and final sets do not start rest; zero seconds disables it', () => {
  let state: State = { ...initialState(), active: startSession(routines[0]!) };
  const exercise = state.active!.exercises[0]!;
  const set = exercise.sets[0]!;
  assert.equal(toggleCompletedSet(state, exercise.exerciseId, set.id), state);
  state = setExerciseRest(state, exercise.exerciseId, 0);
  state.active!.exercises[0]!.sets[0]!.weight = '0';
  state.active!.exercises[0]!.sets[0]!.reps = '5';
  assert.equal(toggleCompletedSet(state, exercise.exerciseId, set.id).active?.restUntil, undefined);
  const finalState: State = { ...state, active: { ...state.active!, exercises: [{ ...exercise, sets: [{ ...set, weight: '0', reps: '5' }] }] } };
  assert.equal(toggleCompletedSet(finalState, exercise.exerciseId, set.id).active?.restUntil, undefined);
});
