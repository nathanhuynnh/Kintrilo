import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { BodyMap } from '../../src/components/BodyMap';
import { Button, Card, Page, styles } from '../../src/components/ui';
import { muscleDescriptions } from '../../src/data/catalog';
import { Muscle } from '../../src/domain/types';

export default function Explore() {
  const [selected, setSelected] = useState<Muscle>('Chest');
  const open = (muscle: Muscle) => { setSelected(muscle); if (muscle === 'Arms') router.push('/anatomy/arms'); else router.push({ pathname: '/muscle/[muscle]', params: { muscle } }); };
  return <Page title="Explore your muscles" subtitle="Hover to highlight on web, or tap a region to see its exercises.">
    <View style={{ flexDirection: 'row', gap: 10 }}>
      {([false, true] as const).map(back => <View key={String(back)} style={[styles.card, { flex: 1, paddingHorizontal: 4, paddingVertical: 12, alignItems: 'center' }]}>
        <Text style={styles.eyebrow}>{back ? 'BACK' : 'FRONT'}</Text>
        <BodyMap selected={selected} back={back} onSelect={open} />
      </View>)}
    </View>
    <Card><Text style={styles.heading}>Choose a muscle group</Text>
      <View style={styles.row}>{(Object.keys(muscleDescriptions) as Muscle[]).map(muscle => <Button key={muscle} title={muscle} secondary={muscle !== selected} onPress={() => open(muscle)} />)}</View>
    </Card>
    <Text style={styles.muted}>The colored regions are an illustrated guide. Exercise instructions and detailed anatomy are still being developed.</Text>
  </Page>;
}
