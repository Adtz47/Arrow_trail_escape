import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

type Props = {
  count: number; // 0-3
  size?: number;
  spacing?: number;
};

export const StarRow: React.FC<Props> = ({ count, size = 24, spacing = 4 }) => {
  return (
    <View style={[styles.row, { gap: spacing }]}>
      {[1, 2, 3].map((i) => (
        <Ionicons
          key={i}
          name={i <= count ? 'star' : 'star-outline'}
          size={size}
          color={i <= count ? COLORS.star : COLORS.starEmpty}
          style={i <= count ? styles.glow : undefined}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  glow: {
    textShadowColor: COLORS.star,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
});
