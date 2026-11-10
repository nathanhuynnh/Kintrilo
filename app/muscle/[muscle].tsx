import React from 'react';
import { Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Button, Card, Page, styles } from '../../src/components/ui';
import { exercises, muscleDescriptions } from '../../src/data/catalog';
import { Muscle } from '../../src/domain/types';
import { useStore } from '../../src/state/store';

export default function MuscleExercises() {
  const { muscle: value } = useLocalSearchParams<{ muscle: string }>();
  const muscle = (Object.keys(muscleDescriptions) as Muscle[]).find(item => item === value);
  const { state, update } = useStore();
  if (!muscle) return <Page title="Muscle not found" subtitle="Choose a region from the body map."><Button title="Back to body map" onPress={() => router.back()} /></Page>;
  const matching = exercises.filter(exercise => exercise.muscle === muscle);
  const routineId = `muscle-${muscle}`;
  const saved = state.routines.some(routine => routine.id === routineId);
  return <Page title={`${muscle} exercises`} subtitle={muscleDescriptions[muscle]}>
    {muscle === 'Arms' && <Button title="Explore individual arm muscles" onPress={() => router.push('/anatomy/arms')} />}
    <Button secondary title="← Back to body map" onPress={() => router.back()} />
    <Text style={styles.heading}>{matching.length} exercises</Text>
    {matching.map(exercise => <Card key={exercise.id}>
      <Text style={styles.heading}>{exercise.name}</Text>
      <Text style={styles.muted}>{exercise.equipment}</Text>
    </Card>)}
    <Card>
      <Text style={styles.heading}>Train {muscle.toLowerCase()}</Text>
      <Text style={styles.muted}>Save these exercises as a routine in your Plan.</Text>
      <Button title={saved ? 'View saved routine' : `Save ${muscle.toLowerCase()} routine`} onPress={() => {
        if (!saved) update(current => ({ ...current, routines: [...current.routines, { id: routineId, name: `${muscle} focus`, subtitle: matching.map(item => item.name).join(' · '), exerciseIds: matching.map(item => item.id) }] }));
        router.push('/plan');
      }} />
    </Card>
    <View><Text style={styles.muted}>Exercise guidance and demonstrations will be added after content review.</Text></View>
  </Page>;
}
