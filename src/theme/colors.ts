export const LightColors = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  primary: '#6366F1',
  primaryLight: '#818CF8',
  secondary: '#8B5CF6',
  accent: '#06B6D4',
  text: '#1E293B',
  textSecondary: '#64748B',
  textTertiary: '#94A3B8',
  border: '#E2E8F0',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
} as const;

export const DarkColors = {
  background: '#0F172A',
  surface: '#1E293B',
  primary: '#818CF8',
  primaryLight: '#A5B4FC',
  secondary: '#A78BFA',
  accent: '#22D3EE',
  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  textTertiary: '#64748B',
  border: '#334155',
  error: '#F87171',
  success: '#34D399',
  warning: '#FBBF24',
} as const;

export type ColorScheme = typeof LightColors;