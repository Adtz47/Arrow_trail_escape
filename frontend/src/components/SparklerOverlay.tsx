import React, { useEffect, useMemo } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
  Easing,
} from 'react-native-reanimated';

type Props = {
  /** Toggle to play the sparkler bursts. Mount/unmount or flip this. */
  active: boolean;
};

type Particle = {
  side: 'left' | 'right';
  startY: number;
  angle: number; // radians, 0 = horizontal outward into screen
  speed: number; // pixels of horizontal travel
  size: number;
  color: string;
  delay: number;
  duration: number;
};

const COLORS = ['#FBBF24', '#FF5A6E', '#5B7CFA', '#22C55E', '#F59E0B', '#E8587A'];

function makeParticles(count: number, screenH: number): Particle[] {
  const out: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const side = i % 2 === 0 ? 'left' : 'right';
    // Spread the starting Y across the middle 70% of the screen
    const startY = screenH * 0.15 + Math.random() * screenH * 0.7;
    // Angle: -50deg..+50deg from horizontal
    const angle = ((Math.random() - 0.5) * 100 * Math.PI) / 180;
    const speed = 180 + Math.random() * 220;
    const size = 4 + Math.random() * 6;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const delay = Math.random() * 350;
    const duration = 700 + Math.random() * 500;
    out.push({ side, startY, angle, speed, size, color, delay, duration });
  }
  return out;
}

/** A single particle that flies outward + fades + slightly falls (gravity). */
const Spark: React.FC<{ p: Particle; trigger: number }> = ({ p, trigger }) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = 0;
    progress.value = withDelay(
      p.delay,
      withTiming(1, { duration: p.duration, easing: Easing.out(Easing.cubic) })
    );
  }, [trigger, p.delay, p.duration, progress]);

  const style = useAnimatedStyle(() => {
    const t = progress.value;
    const dirX = p.side === 'left' ? 1 : -1;
    const dx = dirX * Math.cos(p.angle) * p.speed * t;
    // Slight gravity: dy grows quadratically
    const dyAngle = Math.sin(p.angle) * p.speed * t;
    const gravity = 80 * t * t;
    const dy = dyAngle + gravity;
    const opacity = 1 - t;
    const scale = 1 + t * 0.6;
    return {
      transform: [{ translateX: dx }, { translateY: dy }, { scale }],
      opacity,
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.spark,
        {
          top: p.startY,
          [p.side]: 0,
          width: p.size,
          height: p.size,
          borderRadius: p.size / 2,
          backgroundColor: p.color,
          shadowColor: p.color,
        },
        style,
      ]}
    />
  );
};

export const SparklerOverlay: React.FC<Props> = ({ active }) => {
  const { height } = Dimensions.get('window');
  // Generate fresh particles each time `active` toggles on so layouts vary.
  const particles = useMemo(() => makeParticles(60, height), [active, height]);
  const trigger = useMemo(() => Math.random(), [active]);
  if (!active) return null;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {particles.map((p, i) => (
        <Spark key={`${trigger}-${i}`} p={p} trigger={trigger} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  spark: {
    position: 'absolute',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 8,
    elevation: 6,
  },
});
