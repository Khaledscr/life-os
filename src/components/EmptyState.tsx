import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  buttonText: string;
  onPress: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  buttonText,
  onPress,
}) => {
  const { colors, spacing } = useTheme();

  return (
    <ThemedView
      variant="surface"
      style={{
        padding: spacing.xxl,
        borderRadius: 20,
        alignItems: 'center',
      }}
    >
      <View
        style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: colors.primary + '15',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: spacing.lg,
        }}
      >
        <Ionicons name={icon} size={40} color={colors.primary} />
      </View>
      <ThemedText variant="h2" style={{ marginBottom: spacing.sm }}>
        {title}
      </ThemedText>
      <ThemedText
        variant="body"
        color="textSecondary"
        style={{ textAlign: 'center', marginBottom: spacing.lg }}
      >
        {description}
      </ThemedText>
      <TouchableOpacity
        onPress={onPress}
        style={{
          backgroundColor: colors.primary,
          paddingHorizontal: spacing.xl,
          paddingVertical: spacing.md,
          borderRadius: 12,
        }}
      >
        <ThemedText variant="body" style={{ color: '#FFFFFF', fontWeight: '600' }}>
          {buttonText}
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
};