export type AnatomyTarget = {
  id: string; name: string; parent?: string; view: 'front' | 'back' | 'deep'; description: string;
};
export const armTargets: AnatomyTarget[] = [
  { id: 'biceps', name: 'Biceps brachii', view: 'front', description: 'The biceps contributes to elbow flexion and turning the palm upward. Both heads work together.' },
  { id: 'biceps-long', name: 'Biceps · long head', parent: 'biceps', view: 'front', description: 'The long head lies toward the outer side of the upper arm. Selecting it does not mean an exercise isolates it.' },
  { id: 'biceps-short', name: 'Biceps · short head', parent: 'biceps', view: 'front', description: 'The short head lies toward the inner side of the upper arm. Both biceps heads contribute during curls.' },
  { id: 'brachialis', name: 'Brachialis', view: 'deep', description: 'An elbow flexor beneath the biceps. The deep view exposes it for selection.' },
  { id: 'triceps', name: 'Triceps brachii', view: 'back', description: 'All three triceps heads contribute to straightening the elbow.' },
  { id: 'triceps-long', name: 'Triceps · long head', parent: 'triceps', view: 'back', description: 'The long head crosses both the shoulder and elbow joints.' },
  { id: 'triceps-lateral', name: 'Triceps · lateral head', parent: 'triceps', view: 'back', description: 'The lateral head occupies the outer portion of the posterior upper arm.' },
  { id: 'triceps-medial', name: 'Triceps · medial head', parent: 'triceps', view: 'deep', description: 'Much of the medial head lies beneath the other heads. The deep view exposes it.' },
];
export function armTarget(id: string) { return armTargets.find(target => target.id === id); }
export const anatomySource = 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs';
// These are whole-muscle training relationships, not claims of selective head growth.
export const armExerciseTargets: Record<string, string[]> = {
  curl: ['biceps'], hammer: ['brachialis', 'biceps'], pushdown: ['triceps'], overhead: ['triceps'],
};
export function armMatches(targetId: string): { exerciseId: string; broader: boolean }[] {
  const target = armTarget(targetId);
  if (!target) return [];
  return Object.entries(armExerciseTargets).filter(([, ids]) => ids.includes(target.id) || (!!target.parent && ids.includes(target.parent)))
    .map(([exerciseId, ids]) => ({ exerciseId, broader: !ids.includes(target.id) }));
}
