import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { BodyMap } from '../../src/components/BodyMap';
import { Button, Card, colors, Page, styles } from '../../src/components/ui';
import { exercises, muscleDescriptions } from '../../src/data/catalog';
import { Muscle } from '../../src/domain/types';
import { useStore } from '../../src/state/store';

export default function Explore() {
  const [selected, setSelected] = useState<Muscle>('Chest');
  const [back, setBack] = useState(false);
  const { state, update } = useStore();
  const matching = exercises.filter(exercise => exercise.muscle === selected);
  const saved = state.routines.some(routine => routine.id === `muscle-${selected}`);
  return <Page title="Get to know your body." subtitle="Tap a region or choose a muscle group to explore.">
    <Card>
      <View style={styles.spread}><Text style={styles.eyebrow}>{back ? 'BACK VIEW' : 'FRONT VIEW'}</Text><Button secondary title="Rotate body" onPress={() => { setBack(!back); setSelected(back ? 'Chest' : 'Back'); }} /></View>
      <BodyMap selected={selected} back={back} onSelect={setSelected} />
      <View style={styles.row}>{(Object.keys(muscleDescriptions) as Muscle[]).map(muscle => <Button key={muscle} title={muscle} secondary={muscle !== selected} onPress={() => { setSelected(muscle); if (muscle === 'Back') setBack(true); if (muscle === 'Chest' || muscle === 'Core') setBack(false); }} />)}</View>
    </Card>
    <Card><Text style={styles.eyebrow}>MUSCLE SPOTLIGHT</Text><Text style={styles.heading}>{selected}</Text><Text style={styles.text}>{muscleDescriptions[selected]}</Text>
      {matching.map(exercise => <View key={exercise.id} style={{ gap: 4, paddingVertical: 8 }}><Text style={styles.text}>{exercise.name}</Text><Text style={styles.muted}>{exercise.equipment}</Text></View>)}
      <Button title={saved ? 'View saved routine →' : `Save ${selected.toLowerCase()} routine`} onPress={() => {
        update(current => current.routines.some(routine => routine.id === `muscle-${selected}`) ? current : ({ ...current, routines: [...current.routines, { id: `muscle-${selected}`, name: `${selected} focus`, subtitle: matching.map(item => item.name).join(' · '), exerciseIds: matching.map(item => item.id) }] }));
        router.push('/train');
      }} />
    </Card>
    <Text style={[styles.muted, { color: colors.warning }]}>Exercise library preview. Technique demonstrations and professionally reviewed mobility guidance are planned. This explorer does not diagnose pain or prescribe rehabilitation.</Text>
  </Page>;
}
