import React from 'react';
import { View, ScrollView } from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { useGamificationStore } from '../store/useGamificationStore';

export const AchievementsList: React.FC = () => {
  const { colors, spacing } = useTheme();
  const { achievements } = useGamificationStore();

  const unlocked = achievements.filter(a => a.unlockedAt);
  const locked = achievements.filter(a => !a.unlockedAt);

  return (
    <ThemedView variant="surface" style={{ padding: spacing.lg, borderRadius: 16, marginBottom: spacing.lg }}>
      <ThemedText variant="h2" style={{ marginBottom: spacing.md }}>
        Achievements ({unlocked.length}/{achievements.length})
      </ThemedText>

      {unlocked.length > 0 && (
        <View style={{ marginBottom: spacing.md }}>
          <ThemedText variant="label" style={{ marginBottom: spacing.sm, color: colors.success }}>
            Unlocked
          </ThemedText>
          {unlocked.map((achievement) => (
            <View
              key={achievement.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: spacing.xs,
              }}
            >
              <ThemedText style={{ fontSize: 24, marginRight: spacing.sm }}>{achievement.icon}</ThemedText>
              <View style={{ flex: 1 }}>
                <ThemedText variant="body" style={{ fontWeight: '600' }}>{achievement.title}</ThemedText>
                <ThemedText variant="caption" color="textSecondary">{achievement.description}</ThemedText>
              </View>
            </View>
          ))}
        </View>
      )}

      {locked.length > 0 && (
        <View>
          <ThemedText variant="label" style={{ marginBottom: spacing.sm, color: colors.textSecondary }}>
            Locked
          </ThemedText>
          {locked.map((achievement) => (
            <View
              key={achievement.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: spacing.xs,
                opacity: 0.5,
              }}
            >
              <ThemedText style={{ fontSize: 24, marginRight: spacing.sm }}>🔒</ThemedText>
              <View style={{ flex: 1 }}>
                <ThemedText variant="body">{achievement.title}</ThemedText>
                <ThemedText variant="caption" color="textSecondary">{achievement.description}</ThemedText>
              </View>
            </View>
          ))}
        </View>
      )}
    </ThemedView>
  );
};