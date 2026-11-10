import { Exercise, Muscle, Routine } from '../domain/types';

export const exercises: Exercise[] = [
  { id: 'bench', name: 'Dumbbell bench press', muscle: 'Chest', equipment: 'Dumbbells' },
  { id: 'row', name: 'Seated cable row', muscle: 'Back', equipment: 'Cable machine' },
  { id: 'press', name: 'Seated shoulder press', muscle: 'Shoulders', equipment: 'Dumbbells' },
  { id: 'curl', name: 'Dumbbell curl', muscle: 'Arms', equipment: 'Dumbbells' },
  { id: 'hammer', name: 'Dumbbell hammer curl', muscle: 'Arms', equipment: 'Dumbbells' },
  { id: 'pushdown', name: 'Cable triceps pushdown', muscle: 'Arms', equipment: 'Cable machine' },
  { id: 'overhead', name: 'Overhead cable triceps extension', muscle: 'Arms', equipment: 'Cable machine' },
  { id: 'crunch', name: 'Cable crunch', muscle: 'Core', equipment: 'Cable machine' },
  { id: 'squat', name: 'Goblet squat', muscle: 'Legs', equipment: 'Dumbbell' },
  { id: 'rdl', name: 'Romanian deadlift', muscle: 'Legs', equipment: 'Dumbbells' },
  { id: 'pulldown', name: 'Lat pulldown', muscle: 'Back', equipment: 'Cable machine' },
];
export const routines: Routine[] = [
  { id: 'upper', name: 'Upper body foundations', subtitle: 'Chest · back · shoulders · arms', exerciseIds: ['bench', 'row', 'press', 'curl'] },
  { id: 'lower', name: 'Lower body foundations', subtitle: 'Legs · core', exerciseIds: ['squat', 'rdl', 'crunch'] },
  { id: 'full', name: 'Full body reset', subtitle: 'A little of everything', exerciseIds: ['squat', 'bench', 'row'] },
];
export const muscleDescriptions: Record<Muscle, string> = {
  Chest: 'The pectoral muscles contribute to pushing movements and moving your arms across your body.',
  Back: 'Several muscle groups support pulling movements, shoulder movement, and trunk position.',
  Shoulders: 'The deltoids contribute to lifting and positioning your arms in different directions.',
  Arms: 'The biceps and triceps contribute to bending and straightening your elbows.',
  Core: 'Muscles around your trunk contribute to movement and stability.',
  Legs: 'Your quadriceps, hamstrings, glutes, and calves contribute to lower-body movement.',
};
export const demoWorkouts: (Routine & { person: string; initials: string; caption: string })[] = [
  { id: 'demo-maya', name: 'Maya’s pull day', subtitle: 'Back · arms · 3 exercises', exerciseIds: ['pulldown', 'row', 'curl'], person: 'Maya R.', initials: 'MR', caption: 'Showing up, one session at a time.' },
  { id: 'demo-jordan', name: 'Jordan’s full body', subtitle: 'Legs · chest · back', exerciseIds: ['squat', 'bench', 'row'], person: 'Jordan K.', initials: 'JK', caption: 'My go-to for a busy week.' },
];
