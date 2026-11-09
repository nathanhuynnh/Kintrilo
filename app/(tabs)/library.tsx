import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Dumbbell, Search } from '../../src/components/icons';
import { Button, Card, colors, Page, styles } from '../../src/components/ui';
import { exercises } from '../../src/data/catalog';
import { Muscle } from '../../src/domain/types';

const muscles: Muscle[] = ['Chest', 'Back', 'Shoulders', 'Arms', 'Core', 'Legs'];

export default function Library() {
  const [query, setQuery] = useState('');
  const [muscle, setMuscle] = useState<Muscle | null>(null);
  const filtered = exercises.filter(exercise =>
    (!muscle || exercise.muscle === muscle) && `${exercise.name} ${exercise.muscle} ${exercise.equipment}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <Page title="Exercise Library" subtitle="Find a movement by name, muscle, or equipment.">
    <View style={[styles.row, { backgroundColor: colors.border, borderRadius: 18, paddingHorizontal: 14, flexWrap: 'nowrap' }]}>
      <Search color={colors.muted} size={20} />
      <TextInput accessibilityLabel="Search exercises" placeholder="Search exercises" placeholderTextColor={colors.muted} value={query} onChangeText={setQuery} style={{ color: colors.text, flex: 1, height: 50, fontSize: 16 }} />
    </View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
      <Button title="All" secondary={muscle !== null} onPress={() => setMuscle(null)} />
      {muscles.map(item => <Button key={item} title={item} secondary={muscle !== item} onPress={() => setMuscle(item)} />)}
    </ScrollView>
    <Text style={styles.heading}>{filtered.length} exercises</Text>
    {filtered.length === 0 && <Card><Text style={styles.text}>No exercises match. Try another name or muscle.</Text></Card>}
    {filtered.map(exercise => <Card key={exercise.id}>
      <View style={styles.row}>
        <View style={{ width: 66, height: 66, borderRadius: 16, backgroundColor: colors.lavender, alignItems: 'center', justifyContent: 'center' }}><Dumbbell color={colors.text} size={28} /></View>
        <View style={{ flex: 1, gap: 4 }}><Text style={styles.heading}>{exercise.name}</Text><Text style={styles.muted}>{exercise.muscle} · {exercise.equipment}</Text></View>
      </View>
    </Card>)}
    <Button secondary title="Explore the body map" onPress={() => router.push('/explore')} />
    <Text style={styles.muted}>Exercise demonstrations and detailed instructions will appear after content review.</Text>
  </Page>;
}
