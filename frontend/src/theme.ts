export const COLORS = {
  bg: '#050510',
  bgSecondary: '#0A0A18',
  surface: '#12131C',
  surfaceLight: '#1A1B26',
  border: 'rgba(255,255,255,0.08)',
  borderActive: '#00E5FF',

  primary: '#00E5FF',
  primaryDark: '#0088CC',
  secondary: '#FF007F',
  secondaryDark: '#B0005A',
  success: '#39FF14',
  warning: '#FFEA00',
  error: '#FF003C',

  text: '#FFFFFF',
  textMuted: '#8A8D98',
  textDim: '#5A5D68',

  star: '#FFD700',
  starEmpty: '#3A3D48',
  coin: '#FFD700',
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
