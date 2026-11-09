import React, { useState } from 'react';
import { router } from 'expo-router';
import { Switch, Text, View } from 'react-native';
import { Button, Card, colors, Page, styles } from '../../src/components/ui';
import { creditedDays, initialState } from '../../src/domain/training';
import { useStore } from '../../src/state/store';

export default function Profile() {
  const { state, update } = useStore();
  const [reset, setReset] = useState(false);
  const frame = state.inventory.find(item => item.id === state.equipped);
  return <Page title="Profile" subtitle="Your goals and progress belong to you.">
    <Card><View style={styles.row}><View style={{ borderWidth: 3, borderColor: frame?.color ?? colors.border, borderRadius: 36, height: 72, width: 72, justifyContent: 'center', alignItems: 'center' }}><Text style={{ fontSize: 30, color: colors.text }}>K</Text></View><View><Text style={styles.heading}>Your Kintrilo</Text><Text style={styles.muted}>Local profile · Level {Math.floor(creditedDays(state) / 5) + 1}</Text></View></View>
      <Text style={styles.text}>{state.history.length} sessions · {creditedDays(state)} training days</Text>
    </Card>
    <Card><View style={styles.spread}><View style={{ flex: 1 }}><Text style={styles.heading}>Public profile</Text><Text style={styles.muted}>{state.isPublic ? 'Public preference selected' : 'Private by default'}</Text></View><Switch accessibilityLabel="Public profile preference" value={state.isPublic} onValueChange={isPublic => update(current => ({ ...current, isPublic }))} trackColor={{ false: colors.border, true: '#A8CAA1' }} thumbColor={colors.dark} /></View>
      <Text style={styles.muted}>Saved locally for now. Nothing is published or shared. Live privacy enforcement will be built with the backend.</Text>
    </Card>
    <Card><Text style={styles.heading}>Weekly commitment</Text><Text style={styles.text}>{state.weeklyGoal} training days per week</Text><Text style={styles.muted}>The prototype uses a fixed three-day goal. Flexible scheduling and planned breaks are next.</Text></Card>
    <Text style={styles.heading}>Your collection</Text>
    {state.inventory.length === 0 ? <Card><Text style={styles.text}>Your first color is waiting.</Text><Text style={styles.muted}>Train on 5 different days to earn your first capsule. Open it from Home.</Text></Card> : state.inventory.map(item => <Card key={item.id}><View style={styles.row}><View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: item.color }} /><Text style={styles.heading}>{item.name}</Text></View><Button title={state.equipped === item.id ? 'Equipped' : 'Equip profile color'} disabled={state.equipped === item.id} onPress={() => update(current => ({ ...current, equipped: item.id }))} /></Card>)}
    <Card><Text style={styles.heading}>Community preview</Text><Text style={styles.muted}>Browse fictional sample workouts and copy one into your plan.</Text><Button secondary title="Browse sample routines" onPress={() => router.push('/community')} /></Card>
    <Card><Text style={styles.heading}>Device data</Text><Text style={styles.muted}>This prototype has no account or cloud backup. Clearing device data removes your workouts, routines, and rewards here.</Text>
      {reset ? <><Text style={{ color: colors.warning }}>Delete all local Kintrilo data? This cannot be undone.</Text><Button title="Keep my data" onPress={() => setReset(false)} /><Button secondary title="Delete all local data" onPress={() => { update(() => initialState()); setReset(false); }} /></> : <Button secondary title="Clear local data…" onPress={() => setReset(true)} />}
    </Card>
  </Page>;
}
