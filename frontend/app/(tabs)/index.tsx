import React, { useEffect, useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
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
  withDelay,
} from 'react-native-reanimated';
import { COLORS, SPACING } from '../../src/theme';
import { LEVELS } from '../../src/data/levels';
import { loadProgress } from '../../src/storage/progress';
import { useAuth } from '../../src/auth/AuthContext';
import { UserProgress } from '../../src/game/types';

export default function HomeTab() {
  const router = useRouter();
  const { user } = useAuth();
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadProgress().then(setProgress);
    }, [])
  );

  const completed = progress
    ? Object.values(progress.levels).filter((l) => l.completed).length
    : 0;
  const lastCompletedId = progress
    ? Object.values(progress.levels)
        .filter((l) => l.completed)
        .map((l) => l.levelId)
        .sort((a, b) => b - a)[0] ?? 0
    : 0;
  const nextLevel = Math.min(lastCompletedId + 1, LEVELS.length);
  const completionPct = Math.round((completed / LEVELS.length) * 100);
  const totalStars = progress?.totalStars ?? 0;
  const maxStars = LEVELS.length * 3;

  // Animations
  const glow = useSharedValue(0);
  const float = useSharedValue(0);
  const pulse = useSharedValue(1);

  useEffect(() => {
    glow.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1800, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.3, { duration: 1800, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    float.value = withRepeat(
      withSequence(
        withTiming(6, { duration: 1400, easing: Easing.inOut(Easing.quad) }),
        withTiming(-6, { duration: 1400, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      true
    );
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.04, { duration: 900 }),
        withTiming(1, { duration: 900 })
      ),
      -1,
      true
    );
  }, [glow, float, pulse]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.6 + glow.value * 0.4,
    transform: [{ scale: 1 + glow.value * 0.08 }],
  }));
  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: float.value }],
  }));
  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <LinearGradient colors={['#050510', '#0A0820', '#050510']} style={StyleSheet.absoluteFill} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* TOP BAR */}
        <View style={styles.topBar}>
          {user ? (
            <TouchableOpacity
              style={styles.profileBtn}
              onPress={() => router.push('/settings')}
              testID="home-profile-chip"
            >
              <View style={styles.avatar}>
                {user.picture ? (
                  <Image source={{ uri: user.picture }} style={styles.avatarImg} />
                ) : (
                  <Ionicons name="person" size={18} color={COLORS.primary} />
                )}
              </View>
              <View>
                <Text style={styles.profileGreet}>Welcome back</Text>
                <Text style={styles.profileName} numberOfLines={1}>
                  {user.name?.split(' ')[0] ?? 'Player'}
                </Text>
              </View>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.profileBtn}
              onPress={() => router.push('/login')}
              testID="home-signin-chip"
            >
              <View style={[styles.avatar, { borderStyle: 'dashed' }]}>
                <Ionicons name="log-in-outline" size={18} color={COLORS.primary} />
              </View>
              <View>
                <Text style={styles.profileGreet}>Tap to</Text>
                <Text style={styles.profileName}>Sign In</Text>
              </View>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.push('/settings')}
            testID="settings-button"
          >
            <Ionicons name="settings-outline" size={22} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        {/* HERO LOGO */}
        <View style={styles.hero}>
          <Animated.View style={[styles.heroGlow, glowStyle]} />
          <Animated.View style={[styles.heroIconWrap, floatStyle]}>
            <View style={styles.heroIcon}>
              <Ionicons name="arrow-forward" size={36} color={COLORS.primary} style={styles.iconShadow} />
            </View>
          </Animated.View>
          <Text style={styles.titleMain} testID="game-title">ARROWS</Text>
          <Text style={styles.titleSub}>PUZZLE ESCAPE</Text>
        </View>

        {/* STATS PILLS */}
        <View style={styles.statsRow}>
          <View style={[styles.statPill, { borderColor: COLORS.star + '40' }]} testID="home-stars-chip">
            <Ionicons name="star" size={14} color={COLORS.star} />
            <Text style={[styles.statPillValue, { color: COLORS.star }]}>{totalStars}</Text>
            <Text style={styles.statPillLabel}>/{maxStars}</Text>
          </View>
          <View style={[styles.statPill, { borderColor: COLORS.coin + '40' }]} testID="home-coins-chip">
            <Ionicons name="cash" size={14} color={COLORS.coin} />
            <Text style={[styles.statPillValue, { color: COLORS.coin }]}>{progress?.coins ?? 0}</Text>
          </View>
          <View style={[styles.statPill, { borderColor: COLORS.warning + '40' }]} testID="home-hints-chip">
            <Ionicons name="bulb" size={14} color={COLORS.warning} />
            <Text style={[styles.statPillValue, { color: COLORS.warning }]}>{progress?.hints ?? 0}</Text>
          </View>
        </View>

        {/* PROGRESS CARD */}
        <View style={styles.progressCard}>
          <View style={styles.progressHead}>
            <View>
              <Text style={styles.progressLabel}>YOUR PROGRESS</Text>
              <Text style={styles.progressValue} testID="home-progress-text">
                {completed} / {LEVELS.length}
                <Text style={styles.progressUnit}> levels</Text>
              </Text>
            </View>
            <View style={styles.progressBadge}>
              <Text style={styles.progressBadgeText}>{completionPct}%</Text>
            </View>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${completionPct}%` }]}
              testID="home-progress-fill"
            />
          </View>
        </View>

        {/* BIG CONTINUE / PLAY BUTTON */}
        <Animated.View style={pulseStyle}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => router.push(`/game?levelId=${nextLevel}`)}
            style={styles.playWrap}
            testID="play-button"
          >
            <LinearGradient
              colors={[COLORS.primary, COLORS.primaryDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.playInner}
            >
              <View style={styles.playLeft}>
                <Text style={styles.playEyebrow}>
                  {completed === 0 ? 'START' : 'CONTINUE'}
                </Text>
                <Text style={styles.playTitle}>Level {nextLevel}</Text>
                <Text style={styles.playSub}>
                  {LEVELS[nextLevel - 1]?.name ?? 'New Challenge'}
                </Text>
              </View>
              <View style={styles.playIconWrap}>
                <Ionicons name="play" size={28} color={COLORS.primary} />
              </View>
            </LinearGradient>
            <View style={styles.playShadow} />
          </TouchableOpacity>
        </Animated.View>

        {/* QUICK ACTIONS BENTO */}
        <Text style={styles.sectionLabel}>QUICK ACCESS</Text>
        <View style={styles.bento}>
          <ActionTile
            icon="grid"
            title="All Levels"
            subtitle={`${LEVELS.length} puzzles`}
            color={COLORS.secondary}
            onPress={() => router.push('/levels')}
            testID="levels-button"
          />
          <ActionTile
            icon="flash"
            title="Daily"
            subtitle="Today's challenge"
            color={COLORS.secondary}
            onPress={() => router.push('/daily')}
            testID="home-daily-tile"
            highlight
          />
          <ActionTile
            icon="trophy"
            title="Ranks"
            subtitle="Top players"
            color={COLORS.star}
            onPress={() => router.push('/leaderboard')}
            testID="home-leaderboard-tile"
          />
          <ActionTile
            icon="bag-handle"
            title="Shop"
            subtitle="Watch & earn"
            color={COLORS.primary}
            onPress={() => router.push('/shop')}
            testID="shop-button"
          />
        </View>

        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
}

function ActionTile({
  icon,
  title,
  subtitle,
  color,
  onPress,
  testID,
  highlight,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  color: string;
  onPress: () => void;
  testID?: string;
  highlight?: boolean;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.actionTile,
        highlight && { borderColor: color + '80', shadowColor: color, shadowOpacity: 0.3 },
      ]}
      testID={testID}
    >
      <View style={[styles.actionIcon, { backgroundColor: color + '14', borderColor: color + '40' }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.actionSub}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
  },
  bottomPad: { height: 100 },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  profileBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,229,255,0.1)',
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImg: { width: 36, height: 36, borderRadius: 18 },
  profileGreet: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  profileName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0.5,
    maxWidth: 160,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  hero: {
    alignItems: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.lg,
    position: 'relative',
  },
  heroGlow: {
    position: 'absolute',
    top: -10,
    width: 200,
    height: 130,
    borderRadius: 100,
    backgroundColor: COLORS.primary,
    opacity: 0.18,
  },
  heroIconWrap: {
    marginBottom: SPACING.sm,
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
    shadowColor: COLORS.primary,
    shadowOpacity: 0.6,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },
  iconShadow: {
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 14,
  },
  titleMain: {
    fontSize: 38,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 4,
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 14,
  },
  titleSub: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 5,
    marginTop: -2,
    opacity: 0.85,
  },

  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
  },
  statPillValue: {
    fontWeight: '900',
    fontSize: 13,
    fontVariant: ['tabular-nums'],
  },
  statPillLabel: {
    color: COLORS.textDim,
    fontWeight: '700',
    fontSize: 11,
    marginLeft: -2,
  },

  progressCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    marginBottom: SPACING.lg,
  },
  progressHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    letterSpacing: 2.5,
    fontWeight: '800',
    marginBottom: 4,
  },
  progressValue: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
  },
  progressUnit: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '700',
  },
  progressBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(0,229,255,0.1)',
    borderWidth: 1,
    borderColor: COLORS.primary + '50',
  },
  progressBadgeText: {
    color: COLORS.primary,
    fontWeight: '900',
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.06)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.8,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 0 },
  },

  playWrap: {
    position: 'relative',
    marginBottom: SPACING.lg,
  },
  playInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: SPACING.lg,
    borderRadius: 20,
    zIndex: 2,
  },
  playLeft: { flex: 1 },
  playEyebrow: {
    color: 'rgba(0,0,0,0.6)',
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '900',
  },
  playTitle: {
    color: '#000',
    fontSize: 28,
    fontWeight: '900',
    marginTop: 2,
  },
  playSub: {
    color: 'rgba(0,0,0,0.7)',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  playIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  playShadow: {
    position: 'absolute',
    left: 8,
    right: 8,
    bottom: -6,
    height: 12,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    opacity: 0.3,
    zIndex: 1,
  },

  sectionLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '800',
    marginLeft: 4,
    marginBottom: SPACING.sm,
  },
  bento: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  actionTile: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 12,
    shadowOpacity: 0,
    elevation: 4,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  actionSub: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
});
