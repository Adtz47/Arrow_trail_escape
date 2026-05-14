import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
  withSequence,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Direction } from '../game/types';
import { DIRECTION_ROTATIONS } from '../game/engine';
import { COLORS } from '../theme';

type Props = {
  direction: Direction | null;
  size: number;
  state: 'idle' | 'firing' | 'gone';
  onPress?: () => void;
  testID?: string;
  fireDelay?: number; // ms — delay before firing animation starts
  highlight?: boolean; // hint highlight
};

const ICON_BY_DIR: Record<Direction, keyof typeof Ionicons.glyphMap> = {
  up: 'arrow-forward',
  down: 'arrow-forward',
  left: 'arrow-forward',
  right: 'arrow-forward',
};

export const ArrowTile: React.FC<Props> = ({
  direction,
  size,
  state,
  onPress,
  testID,
  fireDelay = 0,
  highlight = false,
}) => {
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);
  const glow = useSharedValue(0);
  const appearScale = useSharedValue(0);

  useEffect(() => {
    appearScale.value = withSpring(1, { damping: 12, stiffness: 200 });
  }, [appearScale]);

  useEffect(() => {
    if (state === 'firing' && direction) {
      const dist = size * 1.6;
      const dx = direction === 'left' ? -dist : direction === 'right' ? dist : 0;
      const dy = direction === 'up' ? -dist : direction === 'down' ? dist : 0;

      glow.value = withDelay(
        fireDelay,
        withSequence(
          withTiming(1, { duration: 100 }),
          withTiming(0, { duration: 300 })
        )
      );
      scale.value = withDelay(
        fireDelay,
        withSequence(
          withTiming(1.25, { duration: 100, easing: Easing.out(Easing.cubic) }),
          withTiming(0.6, { duration: 280, easing: Easing.in(Easing.cubic) })
        )
      );
      translateX.value = withDelay(
        fireDelay,
        withTiming(dx, { duration: 360, easing: Easing.in(Easing.cubic) })
      );
      translateY.value = withDelay(
        fireDelay,
        withTiming(dy, { duration: 360, easing: Easing.in(Easing.cubic) })
      );
      opacity.value = withDelay(
        fireDelay + 200,
        withTiming(0, { duration: 200 })
      );
    }
  }, [state, direction, size, fireDelay, scale, translateX, translateY, opacity, glow]);

  useEffect(() => {
    if (highlight) {
      glow.value = withSequence(
        withTiming(1, { duration: 400 }),
        withTiming(0.4, { duration: 400 }),
        withTiming(1, { duration: 400 }),
        withTiming(0.4, { duration: 400 })
      );
      scale.value = withSequence(
        withTiming(1.1, { duration: 300 }),
        withTiming(1, { duration: 300 }),
        withTiming(1.1, { duration: 300 }),
        withTiming(1, { duration: 300 })
      );
    }
  }, [highlight, glow, scale]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value * appearScale.value },
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
    opacity: opacity.value,
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value,
    transform: [{ scale: 1 + glow.value * 0.4 }],
  }));

  if (!direction || state === 'gone') {
    return <View style={[styles.empty, { width: size, height: size }]} testID={testID} />;
  }

  const rotation = DIRECTION_ROTATIONS[direction];

  return (
    <Animated.View
      style={[
        styles.tile,
        { width: size, height: size },
        animStyle,
      ]}
      testID={testID}
      onTouchEnd={() => {
        if (state === 'idle' && onPress) onPress();
      }}
    >
      {/* Outer glow halo (animated) */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.glow,
          {
            width: size,
            height: size,
            backgroundColor: COLORS.primary,
          },
          glowStyle,
        ]}
      />
      <View
        style={[
          styles.inner,
          {
            width: size - 6,
            height: size - 6,
            borderColor: highlight ? COLORS.secondary : COLORS.primary,
            shadowColor: highlight ? COLORS.secondary : COLORS.primary,
          },
        ]}
      >
        <View style={{ transform: [{ rotate: `${rotation}deg` }] }}>
          <Ionicons
            name={ICON_BY_DIR[direction]}
            size={size * 0.55}
            color={highlight ? COLORS.secondary : COLORS.primary}
          />
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  empty: {
    backgroundColor: 'transparent',
  },
  glow: {
    position: 'absolute',
    borderRadius: 16,
    opacity: 0,
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 2,
    backgroundColor: '#0E0F18',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 8,
  },
});
