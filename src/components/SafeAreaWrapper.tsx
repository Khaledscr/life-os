import React from 'react';
import { SafeAreaView, StatusBar, Platform } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface SafeAreaWrapperProps {
  children: React.ReactNode;
}

export const SafeAreaWrapper: React.FC<SafeAreaWrapperProps> = ({ children }) => {
  const { colors, isDark } = useTheme();

  return (
    <SafeAreaView 
      style={{ 
        flex: 1, 
        backgroundColor: colors.background,
      }}
    >
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      {children}
    </SafeAreaView>
  );
};