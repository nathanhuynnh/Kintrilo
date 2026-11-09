import React from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, colors, Page, styles } from '../../src/components/ui';
import { demoWorkouts, exercises } from '../../src/data/catalog';
import { useStore } from '../../src/state/store';

export default function Community() {
  const { state, update } = useStore();
  return <Page title="Better, together." subtitle="Find inspiration. Make the routine your own.">
    <Text style={[styles.muted, { color: colors.warning }]}>Community preview · These are fictional profiles and sample workouts. Live accounts, discovery, and challenges are not connected.</Text>
    {demoWorkouts.map(workout => {
      const saved = state.routines.some(routine => routine.id === workout.id);
      return <Card key={workout.id}>
        <View style={styles.row}><View style={{ width: 46, height: 46, backgroundColor: colors.lavender, borderRadius: 23, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: colors.text, fontWeight: '700' }}>{workout.initials}</Text></View><View><Text style={styles.heading}>{workout.person}</Text><Text style={styles.muted}>Demo profile</Text></View></View>
        <Text style={styles.text}>{workout.caption}</Text>
        <Text style={styles.heading}>{workout.name}</Text>
        {workout.exerciseIds.map(exerciseId => <Text key={exerciseId} style={styles.muted}>↗ {exercises.find(exercise => exercise.id === exerciseId)?.name}</Text>)}
        <Button secondary={saved} title={saved ? 'View saved routine →' : 'Copy routine to Train'} onPress={() => {
          if (saved) { router.push('/plan'); return; }
          update(current => current.routines.some(routine => routine.id === workout.id) ? current : ({ ...current, routines: [...current.routines, { id: workout.id, name: workout.name, subtitle: workout.subtitle, exerciseIds: [...workout.exerciseIds], source: workout.person }] }));
        }} />
      </Card>;
    })}
    <Card><Text style={styles.eyebrow}>COMING NEXT</Text><Text style={styles.heading}>Your circle. Your motivation.</Text><Text style={styles.muted}>Friend requests, consistency challenges, reporting, and blocking will arrive with connected accounts.</Text></Card>
  </Page>;
}
