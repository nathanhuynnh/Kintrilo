import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { colors } from '../../src/components/ui';

export default function TabLayout() {
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.lime, tabBarInactiveTintColor: colors.muted, tabBarStyle: { backgroundColor: colors.bg, borderTopColor: colors.border }, tabBarLabelStyle: { fontSize: 11, fontWeight: '600' } }}>
    {([
      ['index', 'Home', '⌂'], ['train', 'Train', '+'], ['explore', 'Explore', '◎'],
      ['community', 'Community', '◇'], ['profile', 'You', '○'],
    ] as const).map(([name, title, icon]) => <Tabs.Screen key={name} name={name} options={{ title, tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 25 }}>{icon}</Text> }} />)}
  </Tabs>;
}
