import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StoreProvider, useStore } from '../src/state/store';
import { Button, colors, styles } from '../src/components/ui';

function Navigation() {
  const { ready, error, retry } = useStore();
  if (!ready) return <SafeAreaView style={[styles.page, { padding: 24, justifyContent: 'center', gap: 20 }]}>
    <Text style={styles.heading}>{error ?? 'Opening Kintrilo…'}</Text>{error && <Button title="Retry loading" onPress={retry} />}
  </SafeAreaView>;
  return <View style={{ flex: 1, backgroundColor: colors.bg }}>
    <StatusBar barStyle="dark-content" />
    {error && <SafeAreaView edges={['top']} style={{ backgroundColor: colors.card, padding: 12, gap: 8 }}><Text style={{ color: colors.warning }}>{error}</Text><Button title="Retry saving" onPress={retry} /></SafeAreaView>}
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="workout" />
      <Stack.Screen name="completion" />
    </Stack>
  </View>;
}
export default function Layout() { return <SafeAreaProvider><StoreProvider><Navigation /></StoreProvider></SafeAreaProvider>; }
