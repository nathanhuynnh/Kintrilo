import React from 'react';
import { Text, View } from 'react-native';
import { CalendarCheck2, CircleCheck, Dumbbell } from '../../src/components/icons';
import { Card, colors, Page, styles } from '../../src/components/ui';
import { creditedDays, localDay, volume } from '../../src/domain/training';
import { useStore } from '../../src/state/store';

const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Progress() {
  const { state } = useStore();
  const sets = state.history.reduce((total, session) => total + session.exercises.reduce((count, exercise) => count + exercise.sets.filter(set => set.done).length, 0), 0);
  const monday = new Date();
  monday.setHours(12, 0, 0, 0);
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  const week = labels.map((label, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return { label, completed: state.history.some(session => session.localDay === localDay(date)), today: localDay(date) === localDay(new Date()) };
  });
  return <Page title="Progress" subtitle="Your work, saved one session at a time.">
    <View style={[styles.row, { flexWrap: 'nowrap', gap: 8 }]}>
      {[
        { label: 'Workouts', value: state.history.length, icon: <Dumbbell color={colors.text} size={21} />, tint: colors.lavender },
        { label: 'Days', value: creditedDays(state), icon: <CalendarCheck2 color={colors.text} size={21} />, tint: colors.peach },
        { label: 'Sets', value: sets, icon: <CircleCheck color={colors.text} size={21} />, tint: colors.mint },
      ].map(item => <View key={item.label} style={{ flex: 1, backgroundColor: item.tint, borderRadius: 19, padding: 13, gap: 8, minHeight: 102 }}>
        {item.icon}<Text style={{ color: colors.text, fontSize: 22, fontWeight: '700' }}>{item.value}</Text><Text style={{ color: colors.muted, fontSize: 12 }}>{item.label}</Text>
      </View>)}
    </View>
    <Text style={styles.heading}>This week</Text>
    <Card><View style={[styles.row, { flexWrap: 'nowrap', justifyContent: 'space-between', gap: 3 }]}>
      {week.map(day => <View key={day.label} style={{ alignItems: 'center', gap: 8, flex: 1 }}>
        <Text style={{ color: colors.muted, fontSize: 11 }}>{day.label}</Text>
        <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: day.completed ? colors.dark : day.today ? colors.lavender : colors.border, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: day.completed ? '#FFFFFF' : colors.muted, fontWeight: '700' }}>{day.completed ? '✓' : '·'}</Text>
        </View>
      </View>)}
    </View></Card>
    <Text style={styles.heading}>Recent workouts</Text>
    {state.history.length === 0 && <Card><Text style={styles.text}>Your first completed workout will appear here.</Text></Card>}
    {state.history.map(session => {
      const completedSets = session.exercises.reduce((count, exercise) => count + exercise.sets.filter(set => set.done).length, 0);
      return <Card key={session.id}>
        <View style={styles.spread}><Text style={[styles.heading, { flex: 1 }]}>{session.name}</Text><CircleCheck color="#3AA46B" size={22} /></View>
        <Text style={styles.muted}>{session.localDay} · {completedSets} sets · {volume(session).toLocaleString()} kg total volume</Text>
      </Card>;
    })}
  </Page>;
}
