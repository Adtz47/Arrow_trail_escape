import React, { useEffect, useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { COLORS, SPACING } from '../../src/theme';
import { GameButton } from '../../src/components/GameButton';
import { loadProgress, saveProgress } from '../../src/storage/progress';
import { UserProgress } from '../../src/game/types';
import * as Haptics from 'expo-haptics';

type Pack = {
  id: string;
  title: string;
  subtitle: string;
  adsRequired: number;
  hintsReward: number;
  highlight?: boolean;
  icon: keyof typeof Ionicons.glyphMap;
};

const HINT_PACKS: Pack[] = [
  {
    id: 'pack_1',
    title: '1 Hint',
    subtitle: 'Watch 1 ad',
    adsRequired: 1,
    hintsReward: 1,
    icon: 'bulb',
  },
  {
    id: 'pack_3',
    title: '3 Hints',
    subtitle: 'Watch 3 ads',
    adsRequired: 3,
    hintsReward: 3,
    icon: 'bulb',
  },
  {
    id: 'pack_10',
    title: '10 Hints',
    subtitle: 'Watch 10 ads',
    adsRequired: 10,
    hintsReward: 10,
    highlight: true,
    icon: 'bulb',
  },
];

const AD_DURATION_MS = 1500; // simulated per-ad watch time

export default function ShopScreen() {
  const router = useRouter();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [activePack, setActivePack] = useState<Pack | null>(null);
  const [adsWatched, setAdsWatched] = useState(0);
  const [adRunning, setAdRunning] = useState(false);
  const [adCountdown, setAdCountdown] = useState(0);
  const [completedMessage, setCompletedMessage] = useState<string | null>(null);

  const pulse = useSharedValue(1);

  useFocusEffect(
    useCallback(() => {
      loadProgress().then(setProgress);
    }, [])
  );

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.04, { duration: 800 }),
        withTiming(1, { duration: 800 })
      ),
      -1,
      true
    );
  }, [pulse]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  const startPack = (pack: Pack) => {
    Haptics.selectionAsync().catch(() => {});
    setActivePack(pack);
    setAdsWatched(0);
    setAdRunning(false);
    setCompletedMessage(null);
  };

  const closePack = () => {
    setActivePack(null);
    setAdRunning(false);
    setAdsWatched(0);
    setCompletedMessage(null);
  };

  const watchAd = useCallback(async () => {
    if (!activePack || adRunning) return;
    setAdRunning(true);
    setAdCountdown(Math.floor(AD_DURATION_MS / 1000));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});

    // Countdown ticks
    const startedAt = Date.now();
    const ticker = setInterval(() => {
      const remainingMs = AD_DURATION_MS - (Date.now() - startedAt);
      setAdCountdown(Math.max(0, Math.ceil(remainingMs / 1000)));
    }, 250);

    setTimeout(async () => {
      clearInterval(ticker);
      const newWatched = adsWatched + 1;
      setAdsWatched(newWatched);
      setAdRunning(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});

      if (newWatched >= activePack.adsRequired) {
        // Grant hints
        const p = await loadProgress();
        const updated = { ...p, hints: p.hints + activePack.hintsReward };
        await saveProgress(updated);
        setProgress(updated);
        setCompletedMessage(`+${activePack.hintsReward} hint${activePack.hintsReward === 1 ? '' : 's'} unlocked!`);
      }
    }, AD_DURATION_MS);
  }, [activePack, adRunning, adsWatched]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient colors={['#050510', '#0A0820', '#050510']} style={StyleSheet.absoluteFill} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace('/')}
          style={styles.iconBtn}
          testID="shop-back-button"
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.title}>SHOP</Text>
        <View style={{ width: 42 }} />
      </View>

      <View style={styles.balanceWrap}>
        <View style={styles.balanceCard} testID="shop-hints-balance">
          <Ionicons name="bulb" size={24} color={COLORS.warning} />
          <Text style={styles.balanceValue}>{progress?.hints ?? 0}</Text>
          <Text style={styles.balanceLabel}>HINTS AVAILABLE</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroBlock}>
          <Animated.View style={[styles.heroIcon, pulseStyle]}>
            <Ionicons name="play-circle" size={36} color={COLORS.primary} />
          </Animated.View>
          <Text style={styles.heroEyebrow}>WATCH ADS · EARN HINTS</Text>
          <Text style={styles.heroTitle}>Power Up Your Plays</Text>
          <Text style={styles.heroSub}>
            Each ad takes a few seconds. Earn hints to highlight the best move on any level.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>HINT BUNDLES</Text>
        {HINT_PACKS.map((pack) => (
          <TouchableOpacity
            key={pack.id}
            activeOpacity={0.85}
            onPress={() => startPack(pack)}
            style={[styles.packCard, pack.highlight && styles.packHighlight]}
            testID={`shop-pack-${pack.id}`}
          >
            <View style={[styles.packIconWrap, pack.highlight && styles.packIconHighlight]}>
              <Ionicons name={pack.icon} size={24} color={pack.highlight ? COLORS.primary : COLORS.warning} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.packTitleRow}>
                <Text style={styles.packTitle}>{pack.title}</Text>
                {pack.highlight && (
                  <View style={styles.bestBadge}>
                    <Text style={styles.bestBadgeText}>BEST VALUE</Text>
                  </View>
                )}
              </View>
              <Text style={styles.packSubtitle}>{pack.subtitle}</Text>
            </View>
            <View style={styles.adBadge}>
              <Ionicons name="play" size={11} color="#000" />
              <Text style={styles.adBadgeText}>{pack.adsRequired}×</Text>
            </View>
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: SPACING.xl }]}>
          DAILY REWARD
        </Text>
        <View style={[styles.packCard, { borderColor: COLORS.success + '60' }]}>
          <View style={[styles.packIconWrap, { backgroundColor: COLORS.success + '20' }]}>
            <Ionicons name="gift" size={24} color={COLORS.success} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.packTitle}>Daily Login</Text>
            <Text style={styles.packSubtitle}>
              Sign in tomorrow for a free hint
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* AD-WATCH MODAL */}
      <Modal visible={!!activePack} transparent animationType="fade" onRequestClose={closePack}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard} testID="shop-ad-modal">
            {activePack && (completedMessage ? (
              <>
                <View style={[styles.modalHeaderIcon, { backgroundColor: 'rgba(57,255,20,0.15)' }]}>
                  <Ionicons name="checkmark-circle" size={36} color={COLORS.success} />
                </View>
                <Text style={[styles.modalEyebrow, { color: COLORS.success }]}>SUCCESS</Text>
                <Text style={styles.modalTitle}>{completedMessage}</Text>
                <View style={{ marginTop: SPACING.lg }}>
                  <GameButton
                    label="DONE"
                    variant="primary"
                    onPress={closePack}
                    testID="shop-ad-done-button"
                  />
                </View>
              </>
            ) : (
              <>
                <View style={styles.modalHeaderIcon}>
                  <Ionicons name="film" size={36} color={COLORS.primary} />
                </View>
                <Text style={styles.modalEyebrow}>
                  AD {Math.min(adsWatched + 1, activePack.adsRequired)} OF {activePack.adsRequired}
                </Text>
                <Text style={styles.modalTitle}>{activePack.title}</Text>
                <Text style={styles.modalSub}>
                  Watch all {activePack.adsRequired} ad{activePack.adsRequired === 1 ? '' : 's'} to claim your reward.
                </Text>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${(adsWatched / activePack.adsRequired) * 100}%`,
                      },
                    ]}
                    testID="shop-ad-progress"
                  />
                </View>

                <View style={styles.dotsRow}>
                  {Array.from({ length: activePack.adsRequired }).map((_, i) => (
                    <View
                      key={i}
                      style={[
                        styles.dot,
                        i < adsWatched && styles.dotDone,
                        i === adsWatched && adRunning && styles.dotActive,
                      ]}
                    />
                  ))}
                </View>

                {adRunning ? (
                  <View style={styles.adRunningBox}>
                    <Text style={styles.adRunningText}>Playing ad...</Text>
                    <Text style={styles.adCountdown}>{adCountdown}s</Text>
                  </View>
                ) : (
                  <View style={{ marginTop: SPACING.lg, gap: SPACING.sm }}>
                    <GameButton
                      label={`WATCH AD ${adsWatched + 1}`}
                      variant="primary"
                      onPress={watchAd}
                      testID="shop-watch-ad-button"
                      icon={<Ionicons name="play" size={16} color="#000" />}
                    />
                    <GameButton
                      label="CANCEL"
                      variant="ghost"
                      small
                      onPress={closePack}
                      testID="shop-ad-cancel-button"
                    />
                  </View>
                )}
              </>
            ))}
          </View>
        </View>
      </Modal>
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
  balanceWrap: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
  },
  balanceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,234,0,0.3)',
    shadowColor: COLORS.warning,
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
  balanceValue: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  balanceLabel: {
    color: COLORS.warning,
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: '800',
    marginLeft: 'auto',
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  heroBlock: {
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    marginBottom: SPACING.md,
  },
  heroIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(0,229,255,0.1)',
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.5,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  heroEyebrow: {
    color: COLORS.primary,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '800',
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 4,
  },
  heroSub: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
    paddingHorizontal: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '800',
    marginBottom: SPACING.sm,
    marginLeft: 4,
  },
  packCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  packHighlight: {
    borderColor: COLORS.primary + '80',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
  packIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255,234,0,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  packIconHighlight: {
    backgroundColor: 'rgba(0,229,255,0.1)',
  },
  packTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  packTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
  },
  packSubtitle: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  bestBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  bestBadgeText: {
    color: '#000',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  adBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
  },
  adBadgeText: {
    color: '#000',
    fontWeight: '900',
    fontSize: 13,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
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
    borderColor: COLORS.primary + '40',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.4,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 0 },
    elevation: 12,
  },
  modalHeaderIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(0,229,255,0.1)',
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  modalEyebrow: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 4,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
  },
  modalSub: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
  },
  progressTrack: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.06)',
    marginTop: SPACING.lg,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: SPACING.sm,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  dotDone: {
    backgroundColor: COLORS.success,
  },
  dotActive: {
    backgroundColor: COLORS.primary,
  },
  adRunningBox: {
    marginTop: SPACING.lg,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 14,
    backgroundColor: 'rgba(0,229,255,0.08)',
    borderWidth: 1,
    borderColor: COLORS.primary + '50',
    alignItems: 'center',
    gap: 4,
  },
  adRunningText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  adCountdown: {
    color: COLORS.primary,
    fontSize: 28,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
});
