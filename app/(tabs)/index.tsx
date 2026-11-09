import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowRight, Check, Dumbbell, Flame, UserRound } from '../../src/components/icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, colors, Progress, styles } from '../../src/components/ui';
import { creditedDays, localDay, openReward, startSession, streak, weeklyCount } from '../../src/domain/training';
import { useStore } from '../../src/state/store';

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Home() {
  const { state, update } = useStore();
  const [revealed, setRevealed] = React.useState<string | null>(null);
  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 17 ? 'Good afternoon' : 'Good evening';
  const days = creditedDays(state);
  const week = weeklyCount(state, now);
  const currentStreak = streak(state, now);
  const nextRoutine = state.routines[0];
  const available = Math.floor(days / 5) - state.inventory.length;
  const monday = new Date(now);
  monday.setHours(12, 0, 0, 0);
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  const weekDays = weekdays.map((label, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return { label, completed: state.history.some(session => session.localDay === localDay(date)), today: localDay(date) === localDay(now) };
  });
  function startNext() {
    if (!nextRoutine) { router.push('/plan'); return; }
    update(current => current.active ? current : { ...current, active: startSession(nextRoutine) });
    router.push('/workout');
  }
  return <SafeAreaView edges={['top', 'left', 'right']} style={styles.page}>
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.spread}>
        <View style={{ gap: 5 }}><Text style={[styles.muted, { fontSize: 18 }]}>{greeting}</Text><Text accessibilityRole="header" style={styles.title}>Ready to move?</Text></View>
        <Pressable accessibilityLabel="Open profile" accessibilityRole="button" onPress={() => router.push('/profile')} style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center' }}><UserRound color={colors.text} size={23} /></Pressable>
      </View>
      {state.active && <Pressable accessibilityRole="button" accessibilityLabel={`Continue ${state.active.name}`} onPress={() => router.push('/workout')} style={{ backgroundColor: colors.dark, borderRadius: 24, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: colors.lime, alignItems: 'center', justifyContent: 'center' }}><Dumbbell color="#FFFFFF" size={19} /></View>
        <View style={{ flex: 1 }}><Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 15 }} numberOfLines={1}>{state.active.name}</Text><Text style={{ color: '#C5C7C9', marginTop: 3 }}>{state.active.status === 'paused' ? 'Paused · tap to resume' : 'Workout in progress'}</Text></View>
        <ArrowRight color="#FFFFFF" size={22} />
      </Pressable>}
      <View style={{ backgroundColor: colors.dark, borderRadius: 28, padding: 24, gap: 16 }}>
        <Text style={{ color: '#C8CACC', fontSize: 11, fontWeight: '700', letterSpacing: 1.5 }}>NEXT WORKOUT</Text>
        <Text style={{ color: '#FFFFFF', fontSize: 27, fontWeight: '700', letterSpacing: -0.8 }}>{nextRoutine?.name ?? 'Choose a workout'}</Text>
        <Text style={{ color: '#C8CACC', fontSize: 14 }}>{nextRoutine ? `${nextRoutine.exerciseIds.length} exercises · ${nextRoutine.subtitle}` : 'Build your next training session in Plan.'}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={state.active ? 'View your plan' : 'Start next workout'} onPress={state.active ? () => router.push('/plan') : startNext} style={{ backgroundColor: '#FFFFFF', minHeight: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: colors.dark, fontWeight: '700', fontSize: 15 }}>{state.active ? 'View plan' : nextRoutine ? 'Start workout' : 'Open plan'}</Text>
        </Pressable>
      </View>
      <View style={[styles.row, { flexWrap: 'nowrap', gap: 8 }]}>
        {[
          { label: 'Workouts', value: state.history.length, tint: colors.blue, icon: <Dumbbell color="#2C83C5" size={20} /> },
          { label: 'Days', value: days, tint: colors.peach, icon: <Check color="#D98139" size={20} /> },
          { label: 'Week streak', value: currentStreak, tint: colors.lavender, icon: <Flame color={colors.text} size={20} /> },
        ].map(item => <View key={item.label} style={{ flex: 1, backgroundColor: item.tint, borderRadius: 18, minHeight: 98, padding: 12, gap: 5 }}>
          {item.icon}<Text style={{ color: colors.text, fontSize: 22, fontWeight: '700' }}>{item.value}</Text><Text style={{ color: colors.muted, fontSize: 11 }}>{item.label}</Text>
        </View>)}
      </View>
      <View style={styles.spread}><Text style={styles.heading}>This week</Text><Text style={styles.muted}>{week} / {state.weeklyGoal} days</Text></View>
      <Card><View style={[styles.row, { flexWrap: 'nowrap', justifyContent: 'space-between', gap: 3 }]}>
        {weekDays.map(day => <View key={day.label} style={{ flex: 1, alignItems: 'center', gap: 8 }}><Text style={{ color: colors.muted, fontSize: 11 }}>{day.label}</Text><View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: day.completed ? colors.dark : day.today ? colors.lavender : colors.border, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: day.completed ? '#FFFFFF' : colors.muted, fontWeight: '700' }}>{day.completed ? '✓' : '·'}</Text></View></View>)}
      </View></Card>
      <Card>
        <Text style={styles.eyebrow}>MOMENTUM CAPSULE</Text><Text style={styles.heading}>A little reward for showing up</Text>
        <Text style={styles.muted}>Earn a profile color every five training days. Only one day of credit counts per calendar day.</Text>
        <Progress value={available > 0 ? 1 : (days % 5) / 5} />
        <Text style={styles.muted}>{available > 0 ? `${available} ready to open` : `${days % 5} / 5 days toward your next color`}</Text>
        <Button title="Open capsule" disabled={available <= 0} secondary onPress={() => update(current => { const next = openReward(current); setRevealed(next.inventory.at(-1)?.name ?? null); return next; })} />
        {revealed && <Text accessibilityLiveRegion="polite" style={styles.text}>Unlocked: {revealed}. Equip it in Profile.</Text>}
      </Card>
      <Text style={styles.muted}>Your workouts stay on this device. Cloud backup is not connected yet.</Text>
    </ScrollView>
  </SafeAreaView>;
}
