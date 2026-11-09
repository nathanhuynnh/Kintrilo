import React from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { CalendarDays, ChevronRight, Dumbbell } from '../../src/components/icons';
import { Button, Card, colors, Page, styles } from '../../src/components/ui';
import { demoWorkouts } from '../../src/data/catalog';
import { startSession } from '../../src/domain/training';
import { Routine } from '../../src/domain/types';
import { useStore } from '../../src/state/store';

export default function Plan() {
  const { state, update } = useStore();
  function openRoutine(routine: Routine) {
    update(current => current.active ? current : { ...current, active: startSession(routine) });
    router.push('/workout');
  }
  return <Page title="Training Plan" subtitle="Choose a workout that fits your day.">
    <View style={[styles.card, { backgroundColor: colors.lavender, borderWidth: 0 }]}>
      <View style={styles.spread}>
        <View><Text style={styles.eyebrow}>YOUR ROUTINES</Text><Text style={styles.heading}>{state.routines.length} workouts ready</Text></View>
        <CalendarDays color={colors.text} size={28} />
      </View>
      <Text style={styles.muted}>Your weekly goal is {state.weeklyGoal} training days. A scheduled plan is coming next.</Text>
    </View>
    {state.active && <View style={[styles.card, { backgroundColor: colors.dark, borderWidth: 0 }]}>
      <Text style={[styles.eyebrow, { color: '#BFC2C7' }]}>CURRENT WORKOUT</Text>
      <Text style={[styles.heading, { color: '#FFFFFF' }]}>{state.active.name}</Text>
      <Text style={{ color: '#CED0D2' }}>{state.active.status === 'paused' ? 'Paused' : 'In progress'} · Your sets are saved locally</Text>
      <Button title="Continue workout" onPress={() => router.push('/workout')} secondary />
    </View>}
    <Text style={styles.heading}>Your workouts</Text>
    {state.routines.map(routine => <Card key={routine.id}>
      <View style={styles.spread}>
        <View style={{ flex: 1, gap: 5 }}>
          <Text style={styles.heading}>{routine.name}</Text>
          <Text style={styles.muted}>{routine.exerciseIds.length} exercises · {routine.source ? `From ${routine.source}` : routine.subtitle}</Text>
        </View>
        <Dumbbell color={colors.text} size={23} />
      </View>
      <Button title="Start workout" disabled={!!state.active} onPress={() => openRoutine(routine)} />
    </Card>)}
    <Text style={styles.heading}>Try a sample routine</Text>
    <Text style={styles.muted}>Fictional examples you can copy into your own plan.</Text>
    {demoWorkouts.map(workout => {
      const saved = state.routines.some(routine => routine.id === workout.id);
      return <Card key={workout.id}>
        <View style={styles.spread}><Text style={[styles.heading, { flex: 1 }]}>{workout.name}</Text><ChevronRight color={colors.muted} size={22} /></View>
        <Text style={styles.muted}>{workout.exerciseIds.length} exercises · Demo by {workout.person}</Text>
        <Button secondary title={saved ? 'Saved to your workouts' : 'Copy routine'} disabled={saved} onPress={() => update(current => current.routines.some(routine => routine.id === workout.id) ? current : ({ ...current, routines: [...current.routines, { id: workout.id, name: workout.name, subtitle: workout.subtitle, exerciseIds: [...workout.exerciseIds], source: workout.person }] }))} />
      </Card>;
    })}
  </Page>;
}
