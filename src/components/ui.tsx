import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const colors = {
  bg: '#F5F5FA', card: '#FFFFFF', border: '#E5E5EA', text: '#16171A', muted: '#777B84',
  dark: '#171719', lime: '#B7DC72', warning: '#A74242',
  lavender: '#ECECF5', blue: '#E8F3FF', peach: '#FFF0E5', mint: '#EAF7ED',
};
export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  content: { width: '100%', maxWidth: 680, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 28, gap: 20, paddingBottom: 48 },
  title: { color: colors.text, fontSize: 34, fontWeight: '700', letterSpacing: -1.2 },
  heading: { color: colors.text, fontSize: 21, fontWeight: '600', letterSpacing: -0.4 },
  text: { color: colors.text, fontSize: 16, lineHeight: 24 },
  muted: { color: colors.muted, fontSize: 14, lineHeight: 21 },
  eyebrow: { color: colors.muted, fontSize: 11, letterSpacing: 1.5, fontWeight: '700' },
  card: { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 24, padding: 20, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  spread: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  button: { minHeight: 48, paddingHorizontal: 18, paddingVertical: 13, backgroundColor: colors.dark, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  secondary: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  buttonText: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  input: { color: colors.text, backgroundColor: colors.bg, borderRadius: 10, minHeight: 48, padding: 12, borderWidth: 1, borderColor: colors.border, flex: 1, fontSize: 16 },
});
export function Page({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return <SafeAreaView edges={['top', 'left', 'right']} style={styles.page}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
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
    <View style={{ height: 8, width: `${Math.min(1, Math.max(0, value)) * 100}%`, backgroundColor: colors.dark, borderRadius: 4 }} />
  </View>;
}
