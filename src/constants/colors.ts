export const COLORS = {
  primary: '#E30046',
  primaryText: '#B90039',
  grey: '#686873',
  background: '#F5F5F7',
  text: '#1F1F24',
  white: '#FFFFFF',
  success: '#15803D',
  error: '#B91C1C',
  border: '#E8E8EC',
  textDefault: '#111827',
  textMuted: '#686873',
  surface: '#F4F4F6',
  primaryLight: '#FFF0F4',
  successBackground: '#d1fae5',
  errorBackground: '#fee2e2',
  warning: '#fef3c7',
  badgeDefault: '#e5e7eb',
  borderLight: '#ECECF0',
  borderStrong: '#E5E5EA',
  borderSubtle: '#F0F0F2',
  progressTrack: '#E4E4E9',
  switchTrack: '#E0E0E5',
  screen: '#FFFFFF',
  raised: '#FFFFFF',
};

export type Colors = typeof COLORS;

// `white` stays white because it is used for content on top of the brand red.
export const DARK_COLORS: Colors = {
  primary: '#E30046',
  primaryText: '#FF8BA6',
  grey: '#9A9AA5',
  background: '#1C1C21',
  text: '#F4F4F6',
  white: '#FFFFFF',
  success: '#4ADE80',
  error: '#F87171',
  border: '#34343C',
  textDefault: '#F4F4F6',
  textMuted: '#B4B4BF',
  surface: '#232329',
  primaryLight: '#3A1320',
  successBackground: '#14352A',
  errorBackground: '#3B1A1A',
  warning: '#3F3415',
  badgeDefault: '#34343C',
  borderLight: '#2C2C33',
  borderStrong: '#44444D',
  borderSubtle: '#2A2A31',
  progressTrack: '#34343C',
  switchTrack: '#4A4A52',
  screen: '#121215',
  raised: '#3A3A42',
};

export const SPACING = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 40,
  xxl: 48,
};

export const RADIUS = {
  button: 12,
  card: 16,
};

export const FONT_SIZE = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 20,
  xxl: 28,
  display: 32,
};