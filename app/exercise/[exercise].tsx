import React from 'react';
import { Text } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Button, Card, Page, styles } from '../../src/components/ui';
import { exercises } from '../../src/data/catalog';
import { armExerciseTargets, armTarget } from '../../src/data/anatomy';
const instructions: Record<string, string[]> = {
  curl: ['Stand with a dumbbell in each hand and palms facing forward.', 'Keep your upper arms near your sides as you bend your elbows.', 'Lower the weights with control. Avoid swinging your torso.'],
  hammer: ['Hold dumbbells by your sides with palms facing inward.', 'Bend your elbows while keeping your wrists neutral.', 'Lower with control without swinging your upper arms.'],
  pushdown: ['Use a cable station with the pulley above you and a suitable handle.', 'Keep your upper arms near your sides and straighten your elbows.', 'Return with control while keeping your torso steady.'],
  overhead: ['Hold a suitable cable attachment with your upper arms overhead.', 'Straighten your elbows through a comfortable range.', 'Return slowly. Keep the load controlled throughout.'],
};
export default function ExerciseDetails() {
  const { exercise: id } = useLocalSearchParams<{ exercise: string }>();
  const exercise = exercises.find(item => item.id === id);
  return <Page title={exercise?.name ?? 'Exercise unavailable'} subtitle={exercise?.equipment ?? 'Return to the exercise library.'}>
    <Button secondary title="← Back" onPress={() => router.canGoBack() ? router.back() : router.replace('/library')} />
    {exercise && <>
      <Card><Text style={styles.heading}>Muscles trained</Text>{(armExerciseTargets[id] ?? []).map(target => <Text key={target} style={styles.text}>{armTarget(target)?.name}</Text>)}<Text style={styles.muted}>These relationships describe whole-muscle training. No exclusive muscle-head isolation is claimed.</Text></Card>
      <Card><Text style={styles.heading}>Movement overview</Text>{(instructions[id] ?? ['Detailed instructions are being developed.']).map((step, index) => <Text key={step} style={styles.text}>{index + 1}. {step}</Text>)}<Text style={styles.muted}>Draft technique content · professional review and demonstrations are pending.</Text></Card>
    </>}
  </Page>;
}
