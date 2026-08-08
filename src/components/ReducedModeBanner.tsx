import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { useReducedModeStore } from '../store/useReducedModeStore';
import { Ionicons } from '@expo/vector-icons';

export const ReducedModeBanner: React.FC = () => {
  const { colors, spacing } = useTheme();
  const { enabled, toggleReducedMode } = useReducedModeStore();

  if (!enabled) return null;

  return (
    <ThemedView
      style={{
        backgroundColor: colors.warning + '20',
        padding: spacing.sm,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Ionicons name="eye-off" size={16} color={colors.warning} style={{ marginRight: spacing.xs }} />
        <ThemedText variant="caption" style={{ color: colors.warning }}>
          Reduced Mode - Only habits shown
        </ThemedText>
      </View>
      <TouchableOpacity onPress={toggleReducedMode}>
        <Ionicons name="close" size={16} color={colors.warning} />
      </TouchableOpacity>
    </ThemedView>
  );
};