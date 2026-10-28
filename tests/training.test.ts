import assert from 'node:assert/strict';
import test from 'node:test';
import { routines } from '../src/data/catalog';
import { creditedDays, finishSession, initialState, localDay, openReward, startSession, streak, validSet, volume, weekKey, weeklyCount } from '../src/domain/training';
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
