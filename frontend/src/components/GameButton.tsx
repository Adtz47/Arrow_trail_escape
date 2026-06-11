import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  testID?: string;
  disabled?: boolean;
  style?: ViewStyle;
  icon?: React.ReactNode;
  small?: boolean;
};

export const GameButton: React.FC<Props> = ({
  label,
  onPress,
  variant = 'primary',
  testID,
  disabled,
  style,
  icon,
  small,
}) => {
  const gradient =
    variant === 'primary'
      ? ([COLORS.primary, COLORS.primaryDark] as const)
      : variant === 'secondary'
      ? ([COLORS.secondary, COLORS.secondaryDark] as const)
      : variant === 'danger'
      ? ([COLORS.error, '#C0392B'] as const)
      : (['#FFFFFF', '#EDF0F7'] as const);

  const isGhost = variant === 'ghost';
  const accent =
    variant === 'primary'
      ? COLORS.primary
      : variant === 'secondary'
      ? COLORS.secondary
      : variant === 'danger'
      ? COLORS.error
      : 'rgba(20,30,60,0.25)';

  const textColor = isGhost ? COLORS.text : '#FFFFFF';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled}
      testID={testID}
      style={[
        styles.wrapper,
        small && styles.wrapperSmall,
        { shadowColor: accent },
        disabled && styles.disabled,
        style,
      ]}
    >
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.inner, small && styles.innerSmall, isGhost && styles.ghostBorder]}
      >
        {icon}
        <Text style={[styles.label, small && styles.labelSmall, { color: textColor }]}>
          {label}
        </Text>
      </LinearGradient>
      <View
        style={[
          styles.bottomBar,
          small && styles.bottomBarSmall,
          { backgroundColor: isGhost ? 'rgba(20,30,60,0.15)' : accent },
        ]}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 999,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
    position: 'relative',
  },
  wrapperSmall: {
    shadowRadius: 6,
  },
  disabled: {
    opacity: 0.5,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 999,
    zIndex: 1,
  },
  ghostBorder: {
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  innerSmall: {
    paddingVertical: 9,
    paddingHorizontal: 18,
  },
  label: {
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  labelSmall: {
    fontSize: 13,
  },
  bottomBar: {
    position: 'absolute',
    bottom: -4,
    left: 6,
    right: 6,
    height: 6,
    borderRadius: 999,
    opacity: 0.4,
    zIndex: 0,
  },
  bottomBarSmall: {
    bottom: -3,
    height: 4,
  },
});
