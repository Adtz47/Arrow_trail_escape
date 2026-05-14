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
import { GameButton } from '../../src/components/GameButton';
import { dailyLevel } from '../../src/game/levelGenerator';
import { api } from '../../src/api/client';
import { useAuth } from '../../src/auth/AuthContext';
import { loadProgress, saveProgress } from '../../src/storage/progress';

function todayStr(): string {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const DAILY_KEY = '@arrows_daily_';

export default function DailyScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [dateStr] = useState(todayStr());
  const [todaysResult, setTodaysResult] = useState<{ stars: number; moves: number } | null>(null);
  const [board, setBoard] = useState<{ name: string; stars: number; moves: number; userId: string }[]>([]);
  const [loading, setLoading] = useState(true);

  const level = React.useMemo(() => dailyLevel(dateStr), [dateStr]);

  const loadResult = useCallback(async () => {
    try {
      const p = await loadProgress();
      const stored = (p as any).daily?.[dateStr];
      if (stored) setTodaysResult(stored);
    } catch {}
  }, [dateStr]);

  const loadBoard = useCallback(async () => {
    setLoading(true);
    try {
      const lb = await api.dailyLeaderboard(dateStr).catch(() => [] as any);
      setBoard(lb as any);
    } finally {
      setLoading(false);
    }
  }, [dateStr]);

  useFocusEffect(
    useCallback(() => {
      void loadResult();
      void loadBoard();
    }, [loadResult, loadBoard])
  );

  const handlePlay = () => {
    router.push(`/game?levelId=${level.id}&daily=1`);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient colors={['#050510', '#0A0820', '#050510']} style={StyleSheet.absoluteFill} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace('/')}
          style={styles.iconBtn}
          testID="daily-back-button"
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.title}>DAILY</Text>
        <View style={styles.iconBtn}>
          <Ionicons name="calendar" size={16} color={COLORS.secondary} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <Ionicons name="flash" size={32} color={COLORS.secondary} />
          </View>
          <Text style={styles.heroEyebrow}>TODAY'S CHALLENGE</Text>
          <Text style={styles.heroTitle}>{level.name}</Text>
          <Text style={styles.heroDate}>{dateStr}</Text>

          <View style={styles.heroMeta}>
            <Meta label="GRID" value={`${level.size}×${level.size}`} />
            <Meta label="ARROWS" value={`${level.arrows.length}`} />
            <Meta label="OPTIMAL" value={`${level.optimalMoves}`} />
          </View>

          {todaysResult ? (
            <View style={styles.resultBlock} testID="daily-result-card">
              <Text style={styles.resultLabel}>YOUR RESULT</Text>
              <View style={styles.resultRow}>
                {[1, 2, 3].map((i) => (
                  <Ionicons
                    key={i}
                    name="star"
                    size={26}
                    color={i <= todaysResult.stars ? COLORS.star : COLORS.starEmpty}
                    style={i <= todaysResult.stars ? styles.starGlow : undefined}
                  />
                ))}
              </View>
              <Text style={styles.resultMoves}>
                Cleared in {todaysResult.moves} move{todaysResult.moves === 1 ? '' : 's'}
              </Text>
              <View style={{ marginTop: SPACING.md }}>
                <GameButton
                  label="REPLAY"
                  variant="ghost"
                  small
                  onPress={handlePlay}
                  testID="daily-replay-button"
                />
              </View>
            </View>
          ) : (
            <View style={{ marginTop: SPACING.md }}>
              <GameButton
                label="START CHALLENGE"
                variant="secondary"
                onPress={handlePlay}
                testID="daily-play-button"
                icon={<Ionicons name="play" size={18} color="#000" />}
              />
            </View>
          )}
        </View>

        <Text style={[styles.sectionTitle, { marginTop: SPACING.xl }]}>
          DAILY LEADERBOARD
        </Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.secondary}
            style={{ marginTop: 40 }}
            testID="daily-loading"
          />
        ) : board.length === 0 ? (
          <View style={styles.empty} testID="daily-empty">
            <Ionicons name="hourglass-outline" size={36} color={COLORS.textDim} />
            <Text style={styles.emptyText}>
              Be the first to submit a score today!
            </Text>
          </View>
        ) : (
          board.map((row, idx) => (
            <View
              key={row.userId + idx}
              style={styles.row}
              testID={`daily-row-${idx}`}
            >
              <Text style={[styles.rank, idx < 3 && styles.rankTop]}>
                #{idx + 1}
              </Text>
              <View style={styles.avatar}>
                <Ionicons
                  name={idx === 0 ? 'trophy' : 'person'}
                  size={16}
                  color={idx === 0 ? COLORS.star : COLORS.textMuted}
                />
              </View>
              <Text style={styles.rowName}>{row.name || 'Player'}</Text>
              <View style={{ flex: 1 }} />
              <View style={styles.scoreBlock}>
                <View style={styles.starsBlock}>
                  {[1, 2, 3].map((i) => (
                    <Ionicons
                      key={i}
                      name="star"
                      size={10}
                      color={i <= row.stars ? COLORS.star : COLORS.starEmpty}
                    />
                  ))}
                </View>
                <Text style={styles.movesText}>{row.moves} mv</Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.meta}>
      <Text style={styles.metaValue}>{value}</Text>
      <Text style={styles.metaLabel}>{label}</Text>
    </View>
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
    letterSpacing: 6,
    textShadowColor: COLORS.secondary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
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
  scroll: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.secondary + '40',
    shadowColor: COLORS.secondary,
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  heroIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,0,127,0.1)',
    borderWidth: 2,
    borderColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  heroEyebrow: {
    color: COLORS.secondary,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '800',
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '900',
    marginTop: 4,
    textShadowColor: COLORS.secondary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  heroDate: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 4,
    letterSpacing: 1,
  },
  heroMeta: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  meta: {
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  metaValue: {
    color: COLORS.text,
    fontWeight: '900',
    fontSize: 18,
  },
  metaLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '700',
    marginTop: 2,
  },
  resultBlock: {
    marginTop: SPACING.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 16,
    backgroundColor: 'rgba(0,229,255,0.05)',
    borderWidth: 1,
    borderColor: COLORS.primary + '30',
    alignItems: 'center',
  },
  resultLabel: {
    color: COLORS.primary,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '800',
  },
  resultRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 6,
  },
  resultMoves: {
    color: COLORS.text,
    fontSize: 13,
    marginTop: 4,
  },
  starGlow: {
    textShadowColor: COLORS.star,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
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
  rankTop: { color: COLORS.star },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowName: { color: COLORS.text, fontSize: 13, fontWeight: '700' },
  scoreBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,215,0,0.08)',
  },
  starsBlock: { flexDirection: 'row', gap: 2 },
  movesText: {
    color: COLORS.text,
    fontWeight: '800',
    fontSize: 11,
    fontVariant: ['tabular-nums'],
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: SPACING.sm,
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'center',
  },
});
