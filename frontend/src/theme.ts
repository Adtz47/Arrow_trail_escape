export const COLORS = {
  // Lavender-white background (per Arrows: Puzzle Escape reference)
  bg: '#ECEEF8',
  bgSecondary: '#F4F6FB',
  surface: '#FFFFFF',
  surfaceLight: '#F4F6FB',
  border: 'rgba(20,30,60,0.10)',
  borderActive: '#4A6FE3',

  // Blue-purple "Level N" title color
  primary: '#4A6FE3',
  primaryDark: '#3754C9',
  secondary: '#E8587A',
  secondaryDark: '#C8456A',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',

  text: '#1A1F3C',
  textMuted: '#6B7280',
  textDim: '#9AA3B2',

  star: '#FBBF24',
  starEmpty: '#D6DAE3',
  coin: '#FBBF24',

  // Dark navy arrows
  arrow: '#1A1F3C',

  heart: '#E8587A',
  heartEmpty: '#D6DAE3',
};

export const SHADOWS = {
  neonCyan: {
    shadowColor: '#00E5FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
  neonPink: {
    shadowColor: '#FF007F',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
  neonGreen: {
    shadowColor: '#39FF14',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
};

export const FONTS = {
  heading: 'System', // Will fall back; Expo system bold gives weighty look
  body: 'System',
  mono: 'Menlo',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};
