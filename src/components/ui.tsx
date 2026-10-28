import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const colors = { bg: '#10130F', card: '#1C211A', border: '#333B2D', text: '#F4F6EE', muted: '#AFB7A5', lime: '#CAFA66', dark: '#17210A', warning: '#FFD1A1' };
export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  content: { width: '100%', maxWidth: 680, alignSelf: 'center', padding: 24, gap: 20, paddingBottom: 40 },
  title: { color: colors.text, fontSize: 34, fontWeight: '700', letterSpacing: -1.1 },
  heading: { color: colors.text, fontSize: 21, fontWeight: '600', letterSpacing: -0.4 },
  text: { color: colors.text, fontSize: 16, lineHeight: 24 },
  muted: { color: colors.muted, fontSize: 14, lineHeight: 21 },
  eyebrow: { color: colors.lime, fontSize: 11, letterSpacing: 2, fontWeight: '700' },
  card: { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 22, padding: 20, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  spread: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  button: { minHeight: 48, paddingHorizontal: 18, paddingVertical: 13, backgroundColor: colors.lime, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  secondary: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  buttonText: { fontSize: 15, fontWeight: '700', color: colors.dark },
  input: { color: colors.text, backgroundColor: colors.bg, borderRadius: 10, minHeight: 48, padding: 12, borderWidth: 1, borderColor: colors.border, flex: 1, fontSize: 16 },
});
export function Page({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return <SafeAreaView edges={['top', 'left', 'right']} style={styles.page}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>KINTRILO / BUILD YOUR MOMENTUM</Text>
      <View style={{ gap: 8 }}><Text accessibilityRole="header" style={styles.title}>{title}</Text><Text style={styles.muted}>{subtitle}</Text></View>
      {children}
    </ScrollView>
  </SafeAreaView>;
}
export function Card({ children }: { children: React.ReactNode }) { return <View style={styles.card}>{children}</View>; }
export function Button({ title, onPress, secondary = false, disabled = false }: { title: string; onPress: () => void; secondary?: boolean; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.button, secondary && styles.secondary, { opacity: disabled ? 0.45 : pressed ? 0.75 : 1 }]}>
    <Text style={[styles.buttonText, secondary && { color: colors.text }]}>{title}</Text>
  </Pressable>;
}
export function Progress({ value }: { value: number }) {
  return <View accessible accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(Math.min(1, value) * 100) }} style={{ height: 8, borderRadius: 4, backgroundColor: colors.border, overflow: 'hidden' }}>
    <View style={{ height: 8, width: `${Math.min(1, Math.max(0, value)) * 100}%`, backgroundColor: colors.lime, borderRadius: 4 }} />
  </View>;
}
