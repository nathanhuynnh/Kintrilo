import React from 'react';
import { Text } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Button, Card, Page, styles } from '../../src/components/ui';
import { armTarget, armTargets, armMatches } from '../../src/data/anatomy';
import { exercises } from '../../src/data/catalog';
import { useStore } from '../../src/state/store';

export default function Target() {
  const { target: id } = useLocalSearchParams<{ target: string }>();
  const target = armTarget(id);
  const { state, update } = useStore();
  if (!target) return <Page title="Muscle unavailable" subtitle="Choose a muscle from the atlas."><Button title="Open arm atlas" onPress={() => router.replace('/anatomy/arms')} /></Page>;
  const matches = armMatches(target.id);
  return <Page title={target.name} subtitle={target.description}>
    <Button secondary title="← Back" onPress={() => router.canGoBack() ? router.back() : router.replace('/anatomy/arms')} />
    {target.parent && <Card><Text style={styles.heading}>Training this head</Text><Text style={styles.text}>The exercises below train the whole {armTarget(target.parent)?.name}. Head-specific emphasis has not yet been verified for this catalog; these are broader muscle matches.</Text><Button secondary title="View whole muscle" onPress={() => router.push({ pathname: '/anatomy/[target]', params: { target: target.parent! } })} /></Card>}
    {armTargets.filter(item => item.parent === id).map(item => <Button secondary key={item.id} title={`Explore ${item.name}`} onPress={() => router.push({ pathname: '/anatomy/[target]', params: { target: item.id } })} />)}
    <Text style={styles.heading}>Exercises · {matches.length}</Text>
    {matches.length === 0 && <Text style={styles.muted}>Exercise content for this muscle is being developed.</Text>}
    {matches.map(match => {
      const exercise = exercises.find(item => item.id === match.exerciseId);
      if (!exercise) return null;
      return <Card key={exercise.id}>
        <Text style={styles.heading}>{exercise.name}</Text><Text style={styles.muted}>{exercise.equipment} · {match.broader ? 'Broader muscle match' : 'Trains this muscle'}</Text>
        <Button secondary title="Exercise details" onPress={() => router.push({ pathname: '/exercise/[exercise]', params: { exercise: exercise.id } })} />
        <Text style={styles.muted}>Choose a routine to add this exercise:</Text>
        {state.routines.map(routine => {
          const added = routine.exerciseIds.includes(exercise.id);
          return <Button key={routine.id} secondary disabled={added} title={`${added ? 'Already in' : 'Add to'} ${routine.name}`} onPress={() => update(current => ({ ...current, routines: current.routines.map(item => item.id !== routine.id || item.exerciseIds.includes(exercise.id) ? item : { ...item, exerciseIds: [...item.exerciseIds, exercise.id] }) }))} />;
        })}
      </Card>;
    })}
    <Button title="View my plan" onPress={() => router.push('/plan')} />
  </Page>;
}
