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
      ? ([COLORS.error, '#B0002A'] as const)
      : (['#1E1F2E', '#0F1018'] as const);

  const textColor = variant === 'ghost' ? COLORS.text : '#000';
  const shadowColor =
    variant === 'primary'
      ? COLORS.primary
      : variant === 'secondary'
      ? COLORS.secondary
      : variant === 'danger'
      ? COLORS.error
      : '#000';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled}
      testID={testID}
      style={[
        styles.wrapper,
        small && styles.wrapperSmall,
        disabled && styles.disabled,
        { shadowColor },
        style,
      ]}
    >
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.inner, small && styles.innerSmall]}
      >
        {icon}
        <Text
          style={[
            styles.label,
            small && styles.labelSmall,
            { color: textColor },
            variant === 'ghost' && { color: COLORS.text },
          ]}
        >
          {label}
        </Text>
      </LinearGradient>
      <View
        style={[
          styles.bottomBar,
          small && styles.bottomBarSmall,
          { backgroundColor: shadowColor === '#000' ? '#000' : shadowColor },
          variant === 'ghost' && { backgroundColor: '#000' },
        ]}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 999,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
    position: 'relative',
  },
  wrapperSmall: {
    shadowRadius: 8,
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
