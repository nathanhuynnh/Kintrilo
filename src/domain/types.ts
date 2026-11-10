export type Muscle = 'Chest' | 'Back' | 'Shoulders' | 'Arms' | 'Core' | 'Legs';
export type Exercise = { id: string; name: string; muscle: Muscle; equipment: string };
export type Routine = { id: string; name: string; subtitle: string; exerciseIds: string[]; source?: string; restSecondsByExercise?: Record<string, number> };
export type WorkoutSet = { id: string; weight: string; reps: string; done: boolean };
export type WorkoutExercise = { exerciseId: string; sets: WorkoutSet[]; restSeconds?: number };
export type Session = {
  id: string; name: string; routineId?: string; startedAt: string; completedAt?: string;
  localDay?: string; week?: string; exercises: WorkoutExercise[];
  // Optional for sessions saved before pause and rest timing were added.
  status?: 'running' | 'paused' | 'completed';
  restUntil?: string;
  restRemainingSeconds?: number;
};
export type InventoryItem = { id: string; name: string; color: string };
export type State = {
  version: 1; isPublic: boolean; weeklyGoal: number; routines: Routine[];
  active: Session | null; history: Session[]; inventory: InventoryItem[]; equipped: string | null;
};
