import React, { useEffect, useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING } from '../../src/theme';
import { api } from '../../src/api/client';
import { useAuth } from '../../src/auth/AuthContext';
import { loadProgress } from '../../src/storage/progress';

type Row = {
  user_id: string;
  name?: string;
  totalStars: number;
  completedLevels: number;
};

export default function LeaderboardScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [localStars, setLocalStars] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      // Sync local progress so guests show up too
      const p = await loadProgress();
      setLocalStars(p.totalStars);
      await api.syncProgress({
        userId: user?.user_id ?? p.userId,
        coins: p.coins,
        hints: p.hints,
        totalStars: p.totalStars,
        levels: p.levels,
      } as any).catch(() => {});
      const lb = await api.leaderboard(50).catch(() => [] as any);
      setRows(lb as any);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load])
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient colors={['#050510', '#0A0820', '#050510']} style={StyleSheet.absoluteFill} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace('/')}
          style={styles.iconBtn}
          testID="leaderboard-back-button"
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.title}>LEADERBOARD</Text>
        <View style={styles.iconBtn}>
          <Ionicons name="trophy" size={16} color={COLORS.star} />
        </View>
      </View>

      <View style={styles.youCard} testID="leaderboard-you-card">
        <View style={styles.youAvatar}>
          <Ionicons name="person" size={20} color={COLORS.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.youName}>{user?.name ?? 'Guest Player'}</Text>
          <Text style={styles.youSub}>{user?.email ?? 'Sign in to compete globally'}</Text>
        </View>
        <View style={styles.youStars}>
          <Ionicons name="star" size={14} color={COLORS.star} />
          <Text style={styles.youStarsText}>{localStars}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>TOP PLAYERS</Text>
        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary} testID="leaderboard-loading" style={{ marginTop: 40 }} />
        ) : rows.length === 0 ? (
          <View style={styles.empty} testID="leaderboard-empty">
            <Ionicons name="hourglass-outline" size={40} color={COLORS.textDim} />
            <Text style={styles.emptyText}>No rankings yet. Be the first!</Text>
          </View>
        ) : (
          rows.map((row, idx) => (
            <View key={row.user_id + idx} style={styles.row} testID={`leaderboard-row-${idx}`}>
              <Text style={[styles.rank, idx < 3 && styles.rankTop]}>
                #{idx + 1}
              </Text>
              <View style={styles.avatar}>
                <Ionicons
                  name={idx === 0 ? 'trophy' : 'person'}
                  size={18}
                  color={idx === 0 ? COLORS.star : COLORS.textMuted}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.rowName}>{row.name || row.user_id.slice(0, 10) + '…'}</Text>
                <Text style={styles.rowSub}>{row.completedLevels} levels cleared</Text>
              </View>
              <View style={styles.rowStars}>
                <Ionicons name="star" size={12} color={COLORS.star} />
                <Text style={styles.rowStarsText}>{row.totalStars}</Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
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
  title: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 3,
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  youCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
    padding: SPACING.md,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.primary + '40',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
  youAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,229,255,0.1)',
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  youName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
  },
  youSub: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  youStars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,215,0,0.1)',
  },
  youStarsText: {
    color: COLORS.star,
    fontWeight: '900',
    fontSize: 13,
  },
  scroll: {
    padding: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: 100,
  },
  sectionTitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '800',
    marginBottom: SPACING.sm,
    marginLeft: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  rank: {
    color: COLORS.textMuted,
    fontWeight: '900',
    fontSize: 14,
    minWidth: 36,
    fontVariant: ['tabular-nums'],
  },
  rankTop: {
    color: COLORS.star,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
  },
  rowSub: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 1,
  },
  rowStars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,215,0,0.08)',
  },
  rowStarsText: {
    color: COLORS.star,
    fontWeight: '900',
    fontSize: 12,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: SPACING.sm,
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: 13,
  },
});
