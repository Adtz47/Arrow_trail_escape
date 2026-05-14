import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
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
import { GameButton } from '../src/components/GameButton';
import { COLORS, SPACING } from '../src/theme';
import { useAuth } from '../src/auth/AuthContext';

export default function LoginScreen() {
  const router = useRouter();
  const { user, loading, signInWithGoogle } = useAuth();
  const titleGlow = useSharedValue(0);

  useEffect(() => {
    titleGlow.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.3, { duration: 1500, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
  }, [titleGlow]);

  useEffect(() => {
    if (!loading && user) router.replace('/');
  }, [loading, user, router]);

  const titleStyle = useAnimatedStyle(() => ({
    opacity: 0.85 + titleGlow.value * 0.15,
    textShadowRadius: 10 + titleGlow.value * 20,
  }));

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient colors={['#050510', '#0A0820', '#050510']} style={StyleSheet.absoluteFill} />

      <View style={styles.container}>
        <View style={styles.logoBlock}>
          <View style={styles.iconCircle}>
            <Ionicons name="arrow-forward" size={42} color={COLORS.primary} style={styles.iconGlow} />
          </View>
          <Animated.Text style={[styles.title, titleStyle]}>ARROWS</Animated.Text>
          <Text style={styles.subtitle}>PUZZLE ESCAPE</Text>
          <View style={styles.divider} />
          <Text style={styles.tagline}>Sign in to sync progress, compete daily,{'\n'}and climb the leaderboard.</Text>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary} testID="login-loading" />
        ) : (
          <View style={styles.actions}>
            <GameButton
              label="CONTINUE WITH GOOGLE"
              variant="primary"
              onPress={signInWithGoogle}
              testID="google-signin-button"
              icon={<Ionicons name="logo-google" size={18} color="#000" />}
            />
            <GameButton
              label="PLAY AS GUEST"
              variant="ghost"
              small
              onPress={() => router.replace('/')}
              testID="guest-play-button"
            />
          </View>
        )}

        <Text style={styles.footer}>
          By continuing, you agree to play fair and have fun.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  container: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  logoBlock: { alignItems: 'center', marginTop: SPACING.xxl },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,229,255,0.08)',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.6,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
    marginBottom: SPACING.lg,
  },
  iconGlow: {
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 14,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 4,
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 7,
    marginTop: -2,
    textShadowColor: COLORS.secondary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  divider: {
    width: 80,
    height: 2,
    backgroundColor: COLORS.primary,
    opacity: 0.5,
    marginVertical: SPACING.lg,
  },
  tagline: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },
  actions: {
    width: '100%',
    alignItems: 'center',
    gap: SPACING.md,
  },
  footer: {
    color: COLORS.textDim,
    fontSize: 11,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
});
