import { routines } from '../data/catalog';
import { Routine, Session, State, WorkoutSet } from './types';

export const initialState = (): State => ({
  version: 1, isPublic: false, weeklyGoal: 3, routines: routines.map(r => ({ ...r, exerciseIds: [...r.exerciseIds] })),
  active: null, history: [], inventory: [], equipped: null,
});
let sequence = 0;
export const id = () => `${Date.now()}-${++sequence}-${Math.random().toString(36).slice(2, 8)}`;
export const emptySet = (): WorkoutSet => ({ id: id(), weight: '', reps: '', done: false });
export function localDay(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export function weekKey(date: Date): string {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  return localDay(monday);
}
export function startSession(routine: Routine, now = new Date()): Session {
  return { id: id(), name: routine.name, startedAt: now.toISOString(), status: 'running', exercises: routine.exerciseIds.map(exerciseId => ({ exerciseId, sets: [emptySet(), emptySet(), emptySet()] })) };
}
export function restSecondsRemaining(session: Session, now = new Date()): number | null {
  if (session.status === 'paused') return session.restRemainingSeconds ?? null;
  if (!session.restUntil) return null;
  const deadline = Date.parse(session.restUntil);
  return Number.isFinite(deadline) ? Math.max(0, Math.ceil((deadline - now.getTime()) / 1000)) : 0;
}
export function startRest(state: State, seconds = 90, now = new Date()): State {
  if (!state.active || state.active.status === 'paused' || !Number.isInteger(seconds) || seconds <= 0) return state;
  return { ...state, active: { ...state.active, restUntil: new Date(now.getTime() + seconds * 1000).toISOString(), restRemainingSeconds: undefined } };
}
export function pauseSession(state: State, now = new Date()): State {
  if (!state.active || state.active.status === 'paused') return state;
  return { ...state, active: { ...state.active, status: 'paused', restRemainingSeconds: restSecondsRemaining(state.active, now) ?? undefined, restUntil: undefined } };
}
export function resumeSession(state: State, now = new Date()): State {
  if (!state.active || state.active.status !== 'paused') return state;
  const remaining = state.active.restRemainingSeconds;
  return { ...state, active: { ...state.active, status: 'running', restUntil: remaining && remaining > 0 ? new Date(now.getTime() + remaining * 1000).toISOString() : undefined, restRemainingSeconds: undefined } };
}
export function clearRest(state: State): State {
  if (!state.active || (state.active.restUntil === undefined && state.active.restRemainingSeconds === undefined)) return state;
  return { ...state, active: { ...state.active, restUntil: undefined, restRemainingSeconds: undefined } };
}
export function validSet(set: WorkoutSet): boolean {
  return set.weight.trim() !== '' && Number.isFinite(Number(set.weight)) && Number(set.weight) >= 0
    && /^\d+$/.test(set.reps) && Number(set.reps) > 0 && Number(set.reps) <= 1000;
}
export function finishSession(state: State, now = new Date()): State {
  const active = state.active;
  if (!active || active.status === 'paused' || active.status === 'completed' || state.history.some(s => s.id === active.id)) return state;
  if (!active.exercises.some(e => e.sets.some(s => s.done && validSet(s)))) return state;
  const completed: Session = { ...active, status: 'completed', restUntil: undefined, restRemainingSeconds: undefined, completedAt: now.toISOString(), localDay: localDay(now), week: weekKey(now) };
  return { ...state, active: null, history: [completed, ...state.history] };
}
export function creditedDays(state: State): number {
  return new Set(state.history.map(s => s.localDay).filter(Boolean)).size;
}
export function weeklyCount(state: State, now = new Date()): number {
  return new Set(state.history.filter(s => s.week === weekKey(now)).map(s => s.localDay)).size;
}
export function streak(state: State, now = new Date()): number {
  let count = 0;
  const week = new Date(now);
  // An unfinished current week does not break previously completed weeks.
  if (weeklyCount(state, week) < state.weeklyGoal) week.setDate(week.getDate() - 7);
  while (weeklyCount(state, week) >= state.weeklyGoal) {
    count++;
    week.setDate(week.getDate() - 7);
  }
  return count;
}
export function openReward(state: State): State {
  if (state.inventory.length >= Math.floor(creditedDays(state) / 5)) return state;
  const collection = [
    { name: 'First light', color: '#CAFA66' }, { name: 'Blue hour', color: '#91BCFF' },
    { name: 'Afterglow', color: '#EAA6FF' }, { name: 'Ember', color: '#FFB579' },
  ];
  const reward = collection[state.inventory.length % collection.length]!;
  return { ...state, inventory: [...state.inventory, { ...reward, id: `reward-${state.inventory.length + 1}` }] };
}
export function volume(session: Session): number {
  return session.exercises.reduce((total, exercise) => total + exercise.sets.reduce((sum, set) => sum + (set.done && validSet(set) ? Number(set.weight) * Number(set.reps) : 0), 0), 0);
}
