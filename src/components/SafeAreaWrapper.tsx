import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';

interface SafeAreaWrapperProps {
  children: React.ReactNode;
}

export const SafeAreaWrapper: React.FC<SafeAreaWrapperProps> = ({ children }) => {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0A0A1A' }} edges={['top', 'bottom']}>
      <StatusBar 
        barStyle="light-content"
        backgroundColor="#0A0A1A"
      />
      {children}
    </SafeAreaView>
  );
};