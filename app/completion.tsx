import React from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Check, Clock3, Dumbbell, Layers3 } from '../src/components/icons';
import { Button, Card, colors, Page, styles } from '../src/components/ui';
import { volume } from '../src/domain/training';
import { useStore } from '../src/state/store';

export default function Completion() {
  const { state, error } = useStore();
  const session = state.history[0];
  if (!session) return <Page title="Workout complete" subtitle="Your next session is waiting."><Button title="Done" onPress={() => router.replace('/')} /></Page>;
  const seconds = Math.max(0, Math.floor((Date.parse(session.completedAt ?? '') - Date.parse(session.startedAt)) / 1000));
  const duration = Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : '—';
  const exercises = session.exercises.filter(exercise => exercise.sets.some(set => set.done)).length;
  const sets = session.exercises.reduce((count, exercise) => count + exercise.sets.filter(set => set.done).length, 0);
  const stats = [
    { label: 'Duration', value: duration, icon: <Clock3 color={colors.text} size={23} />, tint: colors.lavender },
    { label: 'Exercises', value: exercises, icon: <Dumbbell color={colors.text} size={23} />, tint: colors.blue },
    { label: 'Sets done', value: sets, icon: <Check color={colors.text} size={23} />, tint: colors.mint },
    { label: 'Kg volume', value: volume(session).toLocaleString(), icon: <Layers3 color={colors.text} size={23} />, tint: colors.peach },
  ];
  return <Page title="Workout complete!" subtitle={session.name}>
    <View style={{ alignSelf: 'center', width: 110, height: 110, borderRadius: 55, backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center', marginVertical: 18 }}><View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: colors.dark, alignItems: 'center', justifyContent: 'center' }}><Check color="#FFFFFF" size={37} strokeWidth={3} /></View></View>
    <View style={[styles.row, { gap: 12 }]}>
      {stats.map(stat => <View key={stat.label} style={{ width: '48%', minHeight: 135, borderRadius: 22, backgroundColor: stat.tint, alignItems: 'center', justifyContent: 'center', gap: 8, flexGrow: 1 }}>
        {stat.icon}<Text style={{ color: colors.text, fontSize: 24, fontWeight: '700' }}>{stat.value}</Text><Text style={styles.muted}>{stat.label}</Text>
      </View>)}
    </View>
    {error && <Card><Text style={{ color: colors.warning }}>{error}</Text></Card>}
    <Text style={[styles.muted, { textAlign: 'center' }]}>Your session is stored on this device. Apple Health export is not connected yet.</Text>
    <Button title="Done" onPress={() => router.replace('/')} />
  </Page>;
}
