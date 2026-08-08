import React from 'react';
import { View } from 'react-native';
import { Card } from './Card';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { useGamificationStore } from '../store/useGamificationStore';
import { Ionicons } from '@expo/vector-icons';

export const LevelProgress: React.FC = () => {
  const { colors, spacing } = useTheme();
  const { level, getLevelProgress } = useGamificationStore();
  const progress = getLevelProgress();

  return (
    <Card style={{ marginBottom: spacing.lg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: colors.primary + '15',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: spacing.md,
            }}
          >
            <Ionicons name="flash" size={20} color={colors.primary} />
          </View>
          <View>
            <ThemedText variant="body" style={{ fontWeight: '700' }}>
              Level {level}
            </ThemedText>
            <ThemedText variant="caption" color="textSecondary">
              {progress.current}/{progress.next} XP
            </ThemedText>
          </View>
        </View>
        <ThemedText variant="h3" style={{ color: colors.primary }}>
          {progress.percent}%
        </ThemedText>
      </View>
      
      <View style={{ height: 6, backgroundColor: colors.border, borderRadius: 3, overflow: 'hidden', marginTop: spacing.sm }}>
        <View
          style={{
            height: '100%',
            width: `${progress.percent}%`,
            backgroundColor: colors.primary,
            borderRadius: 3,
          }}
        />
      </View>
    </Card>
  );
};