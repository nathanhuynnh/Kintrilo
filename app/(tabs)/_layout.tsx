import React from 'react';
import { Tabs } from 'expo-router';
import { BarChart3, CalendarDays, Dumbbell, House, UserRound } from '../../src/components/icons';
import { colors } from '../../src/components/ui';

export default function TabLayout() {
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: colors.text,
    tabBarInactiveTintColor: colors.muted,
    tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border, height: 68, paddingTop: 7, paddingBottom: 7 },
    tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
  }}>
    <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color }) => <House size={22} color={color} strokeWidth={2.2} /> }} />
    <Tabs.Screen name="plan" options={{ title: 'Plan', tabBarIcon: ({ color }) => <CalendarDays size={22} color={color} strokeWidth={2.2} /> }} />
    <Tabs.Screen name="library" options={{ title: 'Library', tabBarIcon: ({ color }) => <Dumbbell size={22} color={color} strokeWidth={2.2} /> }} />
    <Tabs.Screen name="progress" options={{ title: 'Progress', tabBarIcon: ({ color }) => <BarChart3 size={22} color={color} strokeWidth={2.2} /> }} />
    <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color }) => <UserRound size={22} color={color} strokeWidth={2.2} /> }} />
    <Tabs.Screen name="train" options={{ href: null }} />
    <Tabs.Screen name="explore" options={{ href: null }} />
    <Tabs.Screen name="community" options={{ href: null }} />
  </Tabs>;
}
