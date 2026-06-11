import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Dimensions, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { GameButton } from '../src/components/GameButton';
import { StarRow } from '../src/components/StarRow';
import { PuzzleBoard } from '../src/components/PuzzleBoard';
import { SparklerOverlay } from '../src/components/SparklerOverlay';
import { COLORS, SPACING } from '../src/theme';
import { LEVELS, getLevel } from '../src/data/levels';
import { Arrow } from '../src/game/types';
import { checkWin, slideArrow } from '../src/game/engine';
import { loadProgress, recordLevelResult } from '../src/storage/progress';
import { playSfx } from '../src/audio/sounds';
import { api } from '../src/api/client';
import { useAuth } from '../src/auth/AuthContext';
import { showRewardedAd } from '../src/ads/rewarded';
import { showInterstitial } from '../src/ads/interstitial';

export default function GameScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ levelId?: string }>();
  const { user } = useAuth();
  const levelId = parseInt(params.levelId || '1', 10);
  const level = useMemo(() => getLevel(levelId) || LEVELS[0], [levelId]);

  const [active, setActive] = useState<Arrow[]>(level.arrows);
  const [hearts, setHearts] = useState(level.maxHearts);
  const [moves, setMoves] = useState(0);
  const [winData, setWinData] = useState<{ stars: number; coins: number } | null>(null);
  const [celebrating, setCelebrating] = useState(false); // sparklers active before win modal
  const [lost, setLost] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hapticsEnabled, setHapticsEnabled] = useState(true);

  // Board sizing — square, centered, 24dp side margins per spec
  // (cellSize = (screenWidth - 48) / gridSize).
  const screenW = Dimensions.get('window').width;
  const boardSize = screenW - 48;

  useEffect(() => {
    loadProgress().then((p) => setHapticsEnabled(p.hapticsEnabled));
  }, []);

  // Reset state when the level changes
  useEffect(() => {
    setActive(level.arrows);
    setHearts(level.maxHearts);
    setMoves(0);
    setWinData(null);
    setCelebrating(false);
    setLost(false);
  }, [levelId, level]);

  const triggerHaptic = useCallback(
    (style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Medium) => {
      if (hapticsEnabled) Haptics.impactAsync(style).catch(() => {});
    },
    [hapticsEnabled]
  );

  const handleExtract = useCallback(
    (arrowId: string) => {
      const remaining = slideArrow(active, arrowId);
      setActive(remaining);
      setMoves((m) => m + 1);
      triggerHaptic(Haptics.ImpactFeedbackStyle.Light);
      void playSfx('fire');
      if (checkWin(remaining)) {
        // Star = hearts remaining at the end (capped 3)
        const stars = Math.max(1, Math.min(3, hearts));
        const coinsEarned = 20 + stars * 15;
        triggerHaptic(Haptics.ImpactFeedbackStyle.Heavy);
        void playSfx('win');
        // Sparklers fire immediately; the win modal pops in 2s later so the
        // player gets to watch the celebration before being asked to tap NEXT.
        setCelebrating(true);
        setTimeout(() => {
          setWinData({ stars, coins: coinsEarned });
          setCelebrating(false);
        }, 2000);
        (async () => {
          const p = await loadProgress();
          const updated = await recordLevelResult(p, level.id, stars, moves + 1, coinsEarned);
          try {
            await api.syncProgress({
              userId: user?.user_id ?? updated.userId,
              coins: updated.coins,
              hints: updated.hints,
              totalStars: updated.totalStars,
              levels: updated.levels,
            } as any);
          } catch {}
        })();
      }
    },
    [active, hearts, level.id, moves, triggerHaptic, user]
  );

  const handleBlocked = useCallback(() => {
    triggerHaptic(Haptics.ImpactFeedbackStyle.Heavy);
    void playSfx('lose');
    setHearts((h) => {
      const next = h - 1;
      if (next <= 0) setLost(true);
      return Math.max(0, next);
    });
  }, [triggerHaptic]);

  const handleRestart = useCallback(() => {
    setActive(level.arrows);
    setHearts(level.maxHearts);
    setMoves(0);
    setWinData(null);
    setCelebrating(false);
    setLost(false);
  }, [level]);

  const handleHint = useCallback(async () => {
    if (winData || lost) return;
    // For trail extraction, the hint = find any currently-extractable trail and
    // briefly flash it. (Implementation deferred — for v1 we just play an ad.)
    const earned = await showRewardedAd();
    if (!earned) return;
    // No visual hint yet; just consume the ad (placeholder for v1).
  }, [winData, lost]);

  const handleNext = useCallback(async () => {
    const nextId = Math.min(level.id + 1, LEVELS.length);
    if (nextId === level.id) {
      router.replace('/levels');
      return;
    }
    await showInterstitial();
    router.replace(`/game?levelId=${nextId}`);
  }, [level.id, router]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Top HUD */}
      <View style={styles.hud}>
        <TouchableOpacity
          onPress={() => router.replace('/levels')}
          style={styles.iconBtn}
          testID="back-button"
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>

        <View style={styles.hudCenter}>
          <Text style={styles.hudLevelLabel}>Level {level.id}</Text>
        </View>

        <TouchableOpacity
          onPress={handleRestart}
          style={styles.iconBtn}
          testID="header-restart-button"
        >
          <Ionicons name="refresh" size={20} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      {/* Hearts (now active — deduct on blocked move) */}
      <View style={styles.heartsRow}>
        {Array.from({ length: level.maxHearts }).map((_, i) => (
          <Ionicons
            key={i}
            name="heart"
            size={22}
            color={i < hearts ? COLORS.heart : COLORS.heartEmpty}
            style={{ marginHorizontal: 4 }}
          />
        ))}
      </View>

      {/* Puzzle board */}
      <View style={styles.boardWrap}>
        <PuzzleBoard
          level={level}
          active={active}
          size={boardSize}
          onExtract={handleExtract}
          onBlocked={handleBlocked}
        />
      </View>

      {/* Bottom controls */}
      <View style={styles.bottomDivider} />
      <View style={styles.bottomControls}>
        <TouchableOpacity
          style={styles.controlBtn}
          onPress={handleRestart}
          testID="restart-button"
        >
          <Ionicons name="refresh" size={18} color={COLORS.text} />
          <Text style={styles.controlBtnText}>Restart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlBtn, styles.hintBtn]}
          onPress={handleHint}
          testID="hint-button"
        >
          <Ionicons name="bulb" size={18} color="#F59E0B" />
          <Text style={[styles.controlBtnText, { color: '#F59E0B' }]}>Hint (Watch Ad)</Text>
        </TouchableOpacity>
      </View>

      {/* Win celebration: sparklers shoot from both side walls. They fire
          immediately on win and keep playing under the modal too. */}
      <SparklerOverlay active={celebrating || !!winData} />

      {/* WIN MODAL */}
      <Modal visible={!!winData} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard} testID="win-modal">
            <Text style={styles.modalEyebrow}>LEVEL COMPLETE</Text>
            <Text style={styles.modalTitle}>{level.name ?? 'Cleared!'}</Text>
            <View style={{ marginVertical: SPACING.lg }}>
              <StarRow count={winData?.stars ?? 0} size={42} spacing={8} />
            </View>
            <View style={styles.rewardRow}>
              <Ionicons name="cash" size={20} color={COLORS.coin} />
              <Text style={styles.rewardText}>+{winData?.coins ?? 0} coins</Text>
            </View>
            <View style={styles.modalActions}>
              <GameButton label="REPLAY" variant="ghost" small onPress={handleRestart} testID="win-replay-button" />
              <GameButton
                label="NEXT"
                variant="primary"
                small
                onPress={handleNext}
                testID="win-next-button"
                icon={<Ionicons name="play-forward" size={14} color="#FFFFFF" />}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* LOSE MODAL */}
      <Modal visible={lost} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard} testID="lose-modal">
            <Text style={[styles.modalEyebrow, { color: COLORS.error }]}>OUT OF HEARTS</Text>
            <Text style={styles.modalTitle}>Try Again?</Text>
            <View style={styles.modalActions}>
              <GameButton label="MENU" variant="ghost" small onPress={() => router.replace('/levels')} testID="lose-menu-button" />
              <GameButton
                label="RETRY"
                variant="secondary"
                small
                onPress={handleRestart}
                testID="lose-retry-button"
                icon={<Ionicons name="refresh" size={14} color="#FFFFFF" />}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* PAUSE MODAL (kept for parity with prior screens; not auto-triggered) */}
      <Modal visible={paused} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard} testID="pause-modal">
            <Text style={styles.modalEyebrow}>PAUSED</Text>
            <Text style={styles.modalTitle}>Take a Breath</Text>
            <View style={[styles.modalActions, { flexDirection: 'column', gap: SPACING.sm }]}>
              <GameButton label="RESUME" variant="primary" onPress={() => setPaused(false)} testID="pause-resume-button" />
              <GameButton label="QUIT" variant="danger" small onPress={() => router.replace('/levels')} testID="pause-quit-button" />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  hud: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  hudCenter: { flex: 1, alignItems: 'center' },
  hudLevelLabel: {
    color: COLORS.primary,
    fontSize: 22,
    letterSpacing: 0.5,
    fontWeight: '800',
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(20,30,60,0.5)',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  heartsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: SPACING.md,
  },
  boardWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  bottomDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.lg,
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
  },
  controlBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: 'rgba(20,30,60,0.5)',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  hintBtn: { borderColor: '#F59E0B66' },
  controlBtnText: {
    color: COLORS.text,
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 0.5,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(20,25,40,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: 'rgba(20,30,60,0.5)',
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  modalEyebrow: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 8,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 1,
    textAlign: 'center',
  },
  rewardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(251,191,36,0.10)',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(251,191,36,0.30)',
  },
  rewardText: {
    color: COLORS.coin,
    fontWeight: '900',
    fontSize: 14,
  },
  modalActions: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
