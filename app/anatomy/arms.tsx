import React, { useState } from 'react';
import { Text, View, Linking } from 'react-native';
import { router } from 'expo-router';
import { ArmAtlas } from '../../src/components/ArmAtlas';
import { Button, Card, Page, styles } from '../../src/components/ui';
import { anatomySource, armTargets } from '../../src/data/anatomy';

export default function Arms() {
  const [view, setView] = useState<'front' | 'back' | 'deep'>('front');
  const [selected, setSelected] = useState('biceps-long');
  const open = (target: string) => { setSelected(target); router.push({ pathname: '/anatomy/[target]', params: { target } }); };
  return <Page title="Upper-arm atlas" subtitle="Explore a muscle, then find exercises that train it.">
    <Button secondary title="← Body map" onPress={() => router.replace('/explore')} />
    <Card>
      <View style={styles.row}>{(['front', 'back', 'deep'] as const).map(item => <Button key={item} title={item === 'deep' ? 'Deep layer' : item === 'front' ? 'Front' : 'Back'} secondary={view !== item} onPress={() => { setView(item); setSelected(item === 'front' ? 'biceps-long' : item === 'back' ? 'triceps-long' : 'brachialis'); }} />)}</View>
      <ArmAtlas view={view} selected={selected} onSelect={open} />
      <Text style={styles.muted}>Hover to see a name. Tap or click a colored region to open its exercises.</Text>
    </Card>
    <Text style={styles.heading}>Muscles in this view</Text>
    {armTargets.filter(item => item.view === view).map(item => <Button key={item.id} secondary title={item.name} onPress={() => open(item.id)} />)}
    <Card><Text style={styles.eyebrow}>ABOUT THIS ATLAS</Text><Text style={styles.muted}>Original schematic illustration. Muscle outlines and exercise targeting are a first draft awaiting professional review.</Text><Button secondary title="Read anatomy reference" onPress={() => { void Linking.openURL(anatomySource); }} /></Card>
  </Page>;
}
