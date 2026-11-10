import React, { useEffect, useRef, useState } from 'react';
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from 'react-native';
import { Button, Card, colors, Page, styles } from '../../src/components/ui';
import { exercises } from '../../src/data/catalog';
import { clearRest, DEFAULT_REST_SECONDS, emptySet, finishSession, pauseSession, restSecondsRemaining, resumeSession, setExerciseRest, startRest, startSession, toggleCompletedSet, validSet, volume } from '../../src/domain/training';
import { WorkoutSet } from '../../src/domain/types';
import { useStore } from '../../src/state/store';

export default function Train() {
  const { state, update } = useStore();
  const [message, setMessage] = useState('');
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const ding = useAudioPlayer(require('../../assets/sounds/rest-ding.wav'));
  const alertedDeadline = useRef<string | null>(null);
  const active = state.active;
  const paused = active?.status === 'paused';
  useEffect(() => {
    if (!active?.restUntil || paused) return;
    setNow(Date.now());
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [active?.restUntil, paused]);
  const restSeconds = active ? restSecondsRemaining(active, new Date(now)) : null;
  const restLabel = restSeconds === null ? '' : `${Math.floor(restSeconds / 60)}:${String(restSeconds % 60).padStart(2, '0')}`;
  useEffect(() => { void setAudioModeAsync({ playsInSilentMode: true }).catch(() => {}); }, []);
  useEffect(() => {
    const deadline = active?.restUntil;
    if (!deadline || paused || restSeconds !== 0 || alertedDeadline.current === deadline) return;
    alertedDeadline.current = deadline;
    if (Date.now() - Date.parse(deadline) < 5000) {
      void ding.seekTo(0).then(() => ding.play()).catch(() => {});
    }
    update(current => current.active?.restUntil === deadline ? clearRest(current) : current);
  }, [active?.restUntil, paused, restSeconds, ding, update]);
  function changeSet(exerciseId: string, setId: string, patch: Partial<WorkoutSet>) {
    update(current => !current.active || current.active.status === 'paused' ? current : ({ ...current, active: { ...current.active, exercises: current.active.exercises.map(exercise => exercise.exerciseId !== exerciseId ? exercise : { ...exercise, sets: exercise.sets.map(set => set.id !== setId ? set : { ...set, ...patch }) }) } }));
  }
  return <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <Page title={active?.name ?? 'Your training ground.'} subtitle={active ? 'Weights in kg · autosaved on this device' : 'Simple routines. Measurable progress. Your pace.'}>
      {active && <Button secondary title="Back to plan" onPress={() => router.replace('/plan')} />}
      {message !== '' && <Text accessibilityLiveRegion="polite" style={{ color: colors.text }}>{message}</Text>}
      {active ? <>
        <Card>
          <Text style={styles.eyebrow}>WORKOUT STATUS</Text>
          <Text style={styles.heading}>{paused ? 'Paused' : 'In progress'}</Text>
          <Text style={styles.muted}>{paused ? 'Your sets and rest time are saved. Resume when you are ready.' : 'Pause to stop the rest countdown while you take a break.'}</Text>
          <Button title={paused ? 'Resume workout' : 'Pause workout'} onPress={() => { update(current => current.active?.status === 'paused' ? resumeSession(current) : pauseSession(current)); setMessage(''); }} />
          <Text style={styles.muted}>Rest starts automatically when you complete a set. Adjust each exercise below.</Text>
          {restSeconds !== null && <>
            <Text style={styles.heading}>Rest: {restLabel}{paused ? ' · paused' : restSeconds === 0 ? ' · complete' : ''}</Text>
            <Button secondary title="End rest" onPress={() => update(current => clearRest(current))} />
          </>}
        </Card>
        {active.exercises.map(exercise => {
          const info = exercises.find(item => item.id === exercise.exerciseId);
          const previous = state.history.flatMap(session => session.exercises).find(item => item.exerciseId === exercise.exerciseId);
          return <Card key={exercise.exerciseId}>
            <Text style={styles.eyebrow}>{info?.muscle ?? 'EXERCISE'} / {info?.equipment}</Text>
            <Text style={styles.heading}>{info?.name ?? exercise.exerciseId}</Text>
            <View style={styles.row}>
              <Text style={[styles.muted, { flex: 1 }]}>Rest after set: {exercise.restSeconds ?? DEFAULT_REST_SECONDS} sec</Text>
              <Button secondary title="− 15s" disabled={paused || (exercise.restSeconds ?? DEFAULT_REST_SECONDS) <= 0} onPress={() => update(current => setExerciseRest(current, exercise.exerciseId, Math.max(0, (exercise.restSeconds ?? DEFAULT_REST_SECONDS) - 15)))} />
              <Button secondary title="+ 15s" disabled={paused || (exercise.restSeconds ?? DEFAULT_REST_SECONDS) >= 600} onPress={() => update(current => setExerciseRest(current, exercise.exerciseId, Math.min(600, (exercise.restSeconds ?? DEFAULT_REST_SECONDS) + 15)))} />
            </View>
            {previous && <Text style={styles.muted}>Last session: {previous.sets.filter(set => set.done).map(set => `${set.weight} kg × ${set.reps}`).join(' · ')}</Text>}
            <View style={styles.row}><Text style={[styles.muted, { width: 25 }]}>Set</Text><Text style={[styles.muted, { flex: 1 }]}>kg</Text><Text style={[styles.muted, { flex: 1 }]}>Reps</Text><Text style={[styles.muted, { width: 48 }]}>Done</Text></View>
            {exercise.sets.map((set, index) => <View key={set.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={[styles.muted, { width: 25 }]}>{index + 1}</Text>
              <TextInput editable={!paused} accessibilityLabel={`${info?.name} set ${index + 1} weight in kilograms`} keyboardType="decimal-pad" value={set.weight} placeholder="0" placeholderTextColor={colors.muted} maxLength={7} onChangeText={weight => changeSet(exercise.exerciseId, set.id, { weight, done: false })} style={[styles.input, paused && { opacity: 0.5 }]} />
              <TextInput editable={!paused} accessibilityLabel={`${info?.name} set ${index + 1} repetitions`} keyboardType="number-pad" value={set.reps} placeholder="0" placeholderTextColor={colors.muted} maxLength={4} onChangeText={reps => changeSet(exercise.exerciseId, set.id, { reps, done: false })} style={[styles.input, paused && { opacity: 0.5 }]} />
              <Pressable disabled={paused} accessibilityRole="checkbox" accessibilityLabel={`Complete ${info?.name} set ${index + 1}`} accessibilityState={{ checked: set.done, disabled: paused }} onPress={() => {
                if (!set.done && !validSet(set)) { setMessage('Enter a weight of 0 or more and a whole rep count from 1 to 1000.'); return; }
                update(current => toggleCompletedSet(current, exercise.exerciseId, set.id)); setMessage('');
              }} style={[styles.button, { width: 48, paddingHorizontal: 0, backgroundColor: set.done ? colors.dark : colors.border, opacity: paused ? 0.5 : 1 }]}>
                <Text style={{ color: set.done ? '#FFFFFF' : colors.text, fontSize: 20 }}>{set.done ? '✓' : '○'}</Text>
              </Pressable>
            </View>)}
            <Button secondary title="+ Add set" disabled={paused} onPress={() => update(current => !current.active || current.active.status === 'paused' ? current : ({ ...current, active: { ...current.active, exercises: current.active.exercises.map(item => item.exerciseId !== exercise.exerciseId ? item : { ...item, sets: [...item.sets, emptySet()] }) } }))} />
          </Card>;
        })}
        <Button title="Finish workout" disabled={paused} onPress={() => {
          const next = finishSession(state);
          if (next === state) { setMessage('Complete at least one valid set to finish this workout.'); return; }
          update(current => finishSession(current)); setMessage(''); setConfirmDiscard(false); router.replace('/completion');
        }} />
        {confirmDiscard ? <Card><Text style={styles.text}>Discard this unfinished session? Its sets will be removed.</Text><Button title="Keep training" onPress={() => setConfirmDiscard(false)} /><Button secondary title="Discard session" onPress={() => { update(current => ({ ...current, active: null })); setConfirmDiscard(false); router.replace('/plan'); }} /></Card> : <Button secondary title="Discard workout" onPress={() => setConfirmDiscard(true)} />}
      </> : <>
        {state.routines.map(routine => <Card key={routine.id}>
          <Text style={styles.eyebrow}>{routine.source ? `SAVED FROM ${routine.source}` : 'YOUR ROUTINE'}</Text>
          <Text style={styles.heading}>{routine.name}</Text><Text style={styles.muted}>{routine.subtitle}</Text>
          <Text style={styles.muted}>{routine.exerciseIds.length} exercises · Enter your own working weights</Text>
          <Button title="Start workout →" onPress={() => { update(current => current.active ? current : ({ ...current, active: startSession(routine) })); setMessage(''); }} />
        </Card>)}
        <Text style={styles.heading}>Session history</Text>
        {state.history.length === 0 && <Text style={styles.muted}>Your first session starts your story. Completed workouts will appear here.</Text>}
        {state.history.map(session => <Card key={session.id}>
          <Text style={styles.heading}>{session.name}</Text><Text style={styles.muted}>{session.localDay} · {session.exercises.reduce((sum, item) => sum + item.sets.filter(set => set.done).length, 0)} sets · {volume(session).toLocaleString()} kg total volume</Text>
          {session.exercises.map(exercise => <Text key={exercise.exerciseId} style={styles.muted}>{exercises.find(item => item.id === exercise.exerciseId)?.name}: {exercise.sets.filter(set => set.done).map(set => `${set.weight} × ${set.reps}`).join(', ') || 'No completed sets'}</Text>)}
        </Card>)}
      </>}
    </Page>
  </KeyboardAvoidingView>;
}
