import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { LightColors, DarkColors } from './colors';
import { Spacing } from './spacing';
import { Typography } from './typography';

interface Theme {
  colors: {
    background: string;
    surface: string;
    primary: string;
    primaryLight: string;
    secondary: string;
    accent: string;
    text: string;
    textSecondary: string;
    textTertiary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
  };
  spacing: typeof Spacing;
  typography: typeof Typography;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<Theme>({
  colors: LightColors,
  spacing: Spacing,
  typography: Typography,
  isDark: false,
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemColorScheme === 'dark');

  useEffect(() => {
    setIsDark(systemColorScheme === 'dark');
  }, [systemColorScheme]);

  const colors = isDark ? DarkColors : LightColors;

  const theme: Theme = {
    colors: {
      background: colors.background,
      surface: colors.surface,
      primary: colors.primary,
      primaryLight: colors.primaryLight,
      secondary: colors.secondary,
      accent: colors.accent,
      text: colors.text,
      textSecondary: colors.textSecondary,
      textTertiary: colors.textTertiary,
      border: colors.border,
      error: colors.error,
      success: colors.success,
      warning: colors.warning,
    },
    spacing: Spacing,
    typography: Typography,
    isDark,
    toggleTheme: () => setIsDark(prev => !prev),
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};