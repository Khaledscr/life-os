export const LightColors = {
  background: '#0A0A1A',
  surface: '#12122A',
  primary: '#7C3AED',
  primaryLight: '#A78BFA',
  secondary: '#6366F1',
  accent: '#06B6D4',
  text: '#E2E8F0',
  textSecondary: '#94A3B8',
  textTertiary: '#64748B',
  border: '#1E1E3A',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
} as const;

export const DarkColors = {
  background: '#0A0A1A',
  surface: '#12122A',
  primary: '#7C3AED',
  primaryLight: '#A78BFA',
  secondary: '#6366F1',
  accent: '#06B6D4',
  text: '#E2E8F0',
  textSecondary: '#94A3B8',
  textTertiary: '#64748B',
  border: '#1E1E3A',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
} as const;

export type ColorScheme = typeof LightColors;