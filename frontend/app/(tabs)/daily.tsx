import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../../src/theme';

/**
 * Daily challenge is disabled in v1 — the trail-puzzle generator hasn't been
 * built yet, and we ship with only Level 1. The tab is kept as a placeholder
 * so navigation doesn't break; we'll wire it up once trail-puzzle generation
 * exists.
 */
export default function DailyScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace('/')}
          style={styles.iconBtn}
          testID="daily-back-button"
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.title}>DAILY</Text>
        <View style={styles.iconBtn} />
      </View>
      <View style={styles.body}>
        <Ionicons name="calendar-outline" size={56} color={COLORS.textDim} />
        <Text style={styles.title2}>Coming Soon</Text>
        <Text style={styles.sub}>Daily challenges arrive in a future update.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  iconBtn: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: '#FFFFFF',
    borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', justifyContent: 'center',
  },
  title: {
    flex: 1, textAlign: 'center',
    color: COLORS.text, fontSize: 18, fontWeight: '900', letterSpacing: 3,
  },
  body: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: SPACING.xl, gap: SPACING.sm,
  },
  title2: { color: COLORS.text, fontSize: 22, fontWeight: '900', marginTop: SPACING.md },
  sub: { color: COLORS.textMuted, fontSize: 14, textAlign: 'center' },
});
