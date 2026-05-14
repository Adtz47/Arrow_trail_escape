import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { GameButton } from '../src/components/GameButton';
import { COLORS, SPACING } from '../src/theme';
import { loadProgress } from '../src/storage/progress';
import { LEVELS } from '../src/data/levels';
import { useAuth } from '../src/auth/AuthContext';

export default function Home() {
  const router = useRouter();
  const { user: authUser } = useAuth();
  const [coins, setCoins] = useState(0);
  const [stars, setStars] = useState(0);
  const [nextLevel, setNextLevel] = useState(1);

  // Animated values
  const titleGlow = useSharedValue(0);
  const arrowFloat = useSharedValue(0);
  const playPulse = useSharedValue(1);

  useEffect(() => {
    loadProgress().then((p) => {
      setCoins(p.coins);
      setStars(p.totalStars);
      const lastCompleted = Object.values(p.levels)
        .filter((l) => l.completed)
        .map((l) => l.levelId)
        .sort((a, b) => b - a)[0];
      setNextLevel(Math.min((lastCompleted ?? 0) + 1, LEVELS.length));
    });

    titleGlow.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.4, { duration: 1500, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    arrowFloat.value = withRepeat(
      withSequence(
        withTiming(8, { duration: 1200, easing: Easing.inOut(Easing.quad) }),
        withTiming(-8, { duration: 1200, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      true
    );

    playPulse.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 800 }),
        withTiming(1, { duration: 800 })
      ),
      -1,
      true
    );
  }, [titleGlow, arrowFloat, playPulse]);

  const titleStyle = useAnimatedStyle(() => ({
    textShadowRadius: 12 + titleGlow.value * 18,
    opacity: 0.85 + titleGlow.value * 0.15,
  }));

  const deco1Style = useAnimatedStyle(() => ({
    transform: [{ translateY: arrowFloat.value }],
  }));
  const deco2Style = useAnimatedStyle(() => ({
    transform: [{ translateY: arrowFloat.value + 4 }],
  }));
  const deco3Style = useAnimatedStyle(() => ({
    transform: [{ translateY: arrowFloat.value - 3 }],
  }));
  const deco4Style = useAnimatedStyle(() => ({
    transform: [{ translateY: arrowFloat.value + 2 }],
  }));

  const playStyle = useAnimatedStyle(() => ({
    transform: [{ scale: playPulse.value }],
  }));

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient
        colors={['#050510', '#0A0820', '#050510']}
        style={StyleSheet.absoluteFill}
      />

      {/* Decorative ambient arrows */}
      <View style={styles.ambientLayer} pointerEvents="none">
        <DecoArrow style={styles.deco1} animStyle={deco1Style} dir="up" color={COLORS.primary} />
        <DecoArrow style={styles.deco2} animStyle={deco2Style} dir="right" color={COLORS.secondary} />
        <DecoArrow style={styles.deco3} animStyle={deco3Style} dir="down" color={COLORS.primary} />
        <DecoArrow style={styles.deco4} animStyle={deco4Style} dir="left" color={COLORS.secondary} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Top stats */}
        <View style={styles.topStats}>
          <StatChip icon="star" color={COLORS.star} value={stars} testID="home-stars-chip" />
          <StatChip icon="cash" color={COLORS.coin} value={coins} testID="home-coins-chip" />
          {authUser ? (
            <TouchableOpacity
              style={styles.profileChip}
              onPress={() => router.push('/settings')}
              testID="home-profile-chip"
            >
              <Ionicons name="person-circle" size={22} color={COLORS.primary} />
              <Text style={styles.profileName} numberOfLines={1}>
                {authUser.name?.split(' ')[0] ?? 'Player'}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.profileChip}
              onPress={() => router.push('/login')}
              testID="home-signin-chip"
            >
              <Ionicons name="log-in-outline" size={18} color={COLORS.primary} />
              <Text style={[styles.profileName, { color: COLORS.primary }]}>SIGN IN</Text>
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

        {/* Title */}
        <View style={styles.titleBlock}>
          <Animated.Text style={[styles.titlePrimary, titleStyle]} testID="game-title">
            ARROWS
          </Animated.Text>
          <Text style={styles.titleSecondary}>PUZZLE ESCAPE</Text>
          <View style={styles.divider} />
          <Text style={styles.subtitle}>Tap arrows. Trigger chains. Escape the grid.</Text>
        </View>

        {/* Play button */}
        <Animated.View style={[styles.playWrap, playStyle]}>
          <GameButton
            label={`PLAY · Level ${nextLevel}`}
            variant="primary"
            onPress={() => router.push(`/game?levelId=${nextLevel}`)}
            testID="play-button"
            icon={<Ionicons name="play" size={20} color="#000" />}
          />
        </Animated.View>

        {/* Secondary buttons */}
        <View style={styles.secondaryRow}>
          <GameButton
            label="LEVELS"
            variant="secondary"
            small
            onPress={() => router.push('/levels')}
            testID="levels-button"
            icon={<Ionicons name="grid" size={16} color="#000" />}
          />
          <GameButton
            label="SHOP"
            variant="ghost"
            small
            onPress={() => router.push('/shop')}
            testID="shop-button"
            icon={<Ionicons name="bag-handle" size={16} color={COLORS.text} />}
          />
        </View>

        {/* Daily + Leaderboard tiles */}
        <View style={styles.tileRow}>
          <TouchableOpacity
            style={[styles.featureTile, styles.dailyTile]}
            onPress={() => router.push('/daily')}
            testID="home-daily-tile"
          >
            <View style={styles.featureIcon}>
              <Ionicons name="flash" size={22} color={COLORS.secondary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.featureLabel}>DAILY</Text>
              <Text style={styles.featureSub}>Today&apos;s challenge</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.featureTile, styles.leaderTile]}
            onPress={() => router.push('/leaderboard')}
            testID="home-leaderboard-tile"
          >
            <View style={[styles.featureIcon, { backgroundColor: 'rgba(255,215,0,0.1)' }]}>
              <Ionicons name="trophy" size={22} color={COLORS.star} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.featureLabel}>RANKS</Text>
              <Text style={styles.featureSub}>Global leaderboard</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>

        <Text style={styles.footer} testID="home-footer">
          {Object.keys(LEVELS).length} HANDCRAFTED LEVELS
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatChip({
  icon,
  color,
  value,
  testID,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  value: number;
  testID?: string;
}) {
  return (
    <View style={styles.chip} testID={testID}>
      <Ionicons name={icon} size={16} color={color} />
      <Text style={[styles.chipText, { color }]}>{value}</Text>
    </View>
  );
}

function DecoArrow({
  dir,
  color,
  style,
  animStyle,
}: {
  dir: 'up' | 'down' | 'left' | 'right';
  color: string;
  style: any;
  animStyle: any;
}) {
  const icon =
    dir === 'up'
      ? 'arrow-up'
      : dir === 'down'
      ? 'arrow-down'
      : dir === 'left'
      ? 'arrow-back'
      : 'arrow-forward';
  return (
    <Animated.View style={[style, animStyle]}>
      <Ionicons
        name={icon as any}
        size={42}
        color={color}
        style={{
          opacity: 0.18,
          textShadowColor: color,
          textShadowOffset: { width: 0, height: 0 },
          textShadowRadius: 10,
        }}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  ambientLayer: { ...StyleSheet.absoluteFillObject },
  deco1: { position: 'absolute', top: 120, left: 30 },
  deco2: { position: 'absolute', top: 200, right: 24 },
  deco3: { position: 'absolute', bottom: 180, left: 40 },
  deco4: { position: 'absolute', bottom: 280, right: 50 },
  container: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  topStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.xxl,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  chipText: {
    fontWeight: '900',
    fontSize: 14,
  },
  iconBtn: {
    marginLeft: 'auto',
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(0,229,255,0.08)',
    borderWidth: 1,
    borderColor: COLORS.primary + '30',
    maxWidth: 130,
  },
  profileName: {
    color: COLORS.text,
    fontWeight: '800',
    fontSize: 13,
    flexShrink: 1,
  },
  tileRow: {
    marginTop: SPACING.lg,
    gap: SPACING.sm,
  },
  featureTile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  dailyTile: {
    borderColor: COLORS.secondary + '40',
    shadowColor: COLORS.secondary,
    shadowOpacity: 0.3,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
  leaderTile: {
    borderColor: 'rgba(255,215,0,0.3)',
  },
  featureIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,0,127,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureLabel: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  featureSub: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  titleBlock: {
    alignItems: 'center',
    marginTop: SPACING.xl,
    marginBottom: SPACING.xl,
  },
  titlePrimary: {
    fontSize: 56,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 4,
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  titleSecondary: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 8,
    marginTop: -4,
    textShadowColor: COLORS.secondary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  divider: {
    width: 100,
    height: 2,
    backgroundColor: COLORS.primary,
    marginTop: 14,
    marginBottom: 14,
    opacity: 0.6,
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'center',
    letterSpacing: 0.6,
  },
  playWrap: {
    marginTop: SPACING.xl,
    alignItems: 'center',
  },
  secondaryRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.md,
    marginTop: SPACING.lg,
  },
  footer: {
    color: COLORS.textDim,
    fontSize: 11,
    textAlign: 'center',
    marginTop: SPACING.xxl,
    letterSpacing: 2,
  },
});
