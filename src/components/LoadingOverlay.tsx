import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';

interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ visible, message = 'Loading...' }) => {
  const { colors } = useTheme();

  if (!visible) return null;

  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
      }}
    >
      <View
        style={{
          backgroundColor: colors.surface,
          padding: 30,
          borderRadius: 16,
          alignItems: 'center',
          elevation: 5,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
        <ThemedText variant="body" style={{ marginTop: 10 }}>
          {message}
        </ThemedText>
      </View>
    </View>
  );
};