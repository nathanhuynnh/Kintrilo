import React from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, colors, Page, Progress, styles } from '../../src/components/ui';
import { creditedDays, openReward, streak, weeklyCount } from '../../src/domain/training';
import { useStore } from '../../src/state/store';

export default function Home() {
  const { state, update } = useStore();
  const days = creditedDays(state);
  const week = weeklyCount(state);
  const xp = days * 100;
  const available = Math.floor(days / 5) - state.inventory.length;
  const [revealed, setRevealed] = React.useState<string | null>(null);
  return <Page title="A stronger you.\nOne day at a time." subtitle="Your next chapter starts with showing up.">
    <View style={[styles.card, { backgroundColor: colors.lime, borderColor: colors.lime, padding: 24 }]}>
      <Text style={[styles.eyebrow, { color: colors.dark }]}>THIS WEEK’S COMMITMENT</Text>
      <Text style={{ color: colors.dark, fontSize: 52, fontWeight: '700', letterSpacing: -2 }}>{week}<Text style={{ fontSize: 22 }}> / {state.weeklyGoal} days</Text></Text>
      <Text style={{ color: colors.dark, fontSize: 16 }}>{week >= state.weeklyGoal ? 'Goal complete. Make room for recovery.' : `${Math.max(0, state.weeklyGoal - week)} more training days toward your goal.`}</Text>
      <View style={{ height: 1, backgroundColor: '#17210A33', marginVertical: 8 }} />
      <Text style={{ color: colors.dark, fontWeight: '600' }}>{streak(state)} consistent weeks · Rest days belong here too.</Text>
    </View>
    <View style={styles.spread}>
      <View><Text style={styles.heading}>Level {Math.floor(xp / 500) + 1}</Text><Text style={styles.muted}>{xp} lifetime XP</Text></View>
      <Text style={[styles.eyebrow, { letterSpacing: 1 }]}>GROW AT YOUR PACE</Text>
    </View>
    <Progress value={(xp % 500) / 500} />
    <Card>
      <Text style={styles.eyebrow}>{state.active ? 'PICK UP WHERE YOU LEFT OFF' : 'YOUR NEXT SESSION'}</Text>
      <Text style={styles.heading}>{state.active?.name ?? state.routines[0]?.name ?? 'Make time for movement'}</Text>
      <Text style={styles.muted}>Log your sets, see your progress, build your momentum.</Text>
      <Button title={state.active ? 'Continue workout →' : 'Choose a workout →'} onPress={() => router.push('/train')} />
    </Card>
    <Card>
      <Text style={styles.eyebrow}>A LITTLE SURPRISE, EARNED</Text>
      <Text style={styles.heading}>The momentum capsule</Text>
      <Text style={styles.muted}>Earn a profile color every 5 training days. One day of credit per calendar day.</Text>
      <Progress value={available > 0 ? 1 : (days % 5) / 5} />
      <Text style={styles.muted}>{available > 0 ? `${available} capsule${available === 1 ? '' : 's'} ready to open` : `${days % 5} / 5 days toward your next capsule`}</Text>
      <Button title="Open capsule" disabled={available <= 0} secondary onPress={() => {
        update(current => { const next = openReward(current); setRevealed(next.inventory.at(-1)?.name ?? null); return next; });
      }} />
      {revealed && <Text accessibilityLiveRegion="polite" style={[styles.text, { color: colors.lime }]}>Unlocked: {revealed}. Equip it in You.</Text>}
    </Card>
    <Text style={styles.muted}>Local prototype · Your workouts stay on this device. Cloud backup is not connected yet.</Text>
  </Page>;
}
