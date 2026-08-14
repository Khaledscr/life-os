import React from 'react';
import { ScrollView, View, TouchableOpacity } from 'react-native';
import { SafeAreaWrapper } from '../../src/components/SafeAreaWrapper';
import { Card } from '../../src/components/Card';
import { ThemedText } from '../../src/components/ThemedText';
import { LevelProgress } from '../../src/components/LevelProgress';
import { AchievementsList } from '../../src/components/AchievementsList';
import { useTheme } from '../../src/theme/ThemeContext';
import { useGamificationStore } from '../../src/store/useGamificationStore';
import { usePlayerStore } from '../../src/store/usePlayerStore';
import { Ionicons } from '@expo/vector-icons';
import { useHabitStore } from '../../src/store/useHabitStore';
import { Dimensions, PixelRatio } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const STAT_ICONS: Record<string, string> = {
  strength: '💪',
  endurance: '🏃',
  focus: '🧠',
  consistency: '⚡',
};

const STAT_NAMES: Record<string, string> = {
  strength: 'Strength',
  endurance: 'Endurance',
  focus: 'Focus',
  consistency: 'Consistency',
};

const STAT_DESCRIPTIONS: Record<string, string> = {
  strength: '+2 XP per strength habit per level',
  endurance: 'Streak protection at level 5+',
  focus: '+1 Gold per focus habit per level',
  consistency: '+1 XP & +1 Gold per habit per level',
};

export default function ProfileScreen() {
  const { colors, spacing } = useTheme();
  const { width, height } = Dimensions.get('window');
  const scale = Math.min(width, 400) / 375; // 375 is iPhone standard width
  const fs = (size: number) => size * scale; // Font size helper
  const isSmall = width < 380;
  const { level, xp } = useGamificationStore();
  const { rank, gold, stats, skillPoints, levelUpStat } = usePlayerStore();
  const habits = useHabitStore((state) => state.habits);

  // Compute completions per stat
  const statCompletionsMap: Record<string, number> = {};
  habits.forEach(h => {
    if (h.statType) {
      statCompletionsMap[h.statType] = (statCompletionsMap[h.statType] || 0) + h.completions.length;
    }
  });

  const getRankColor = () => {
    switch (rank) {
      case 'S': return '#FFD700';
      case 'A': return '#FF6B6B';
      case 'B': return '#4ECDC4';
      case 'C': return '#45B7D1';
      case 'D': return '#96CEB4';
      case 'E': return '#D4A5A5';
    }
  };

  return (
    <SafeAreaWrapper>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <ThemedText variant="h1" style={{ marginBottom: spacing.lg }}>
          Player Profile
        </ThemedText>

        {/* Rank Card */}
        <Card style={{ marginBottom: spacing.lg, alignItems: 'center', paddingVertical: spacing.xl }}>
          <MaterialCommunityIcons name="sword-cross" size={fs(48)} color={getRankColor()} />
          <View style={{ 
            backgroundColor: getRankColor() + '20', 
            paddingHorizontal: isSmall ? spacing.lg : spacing.xl, 
            paddingVertical: spacing.sm, 
            borderRadius: 20,
            marginTop: spacing.sm 
          }}>
            <ThemedText variant="h1" style={{ color: getRankColor(), fontWeight: '800', fontSize: isSmall ? 24 : 32 }}>
              {rank}-RANK
            </ThemedText>
          </View>
          <ThemedText variant="h2" style={{ marginTop: spacing.sm }}>
            Lv. {level}
          </ThemedText>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: spacing.xs }}>
            <ThemedText style={{ fontSize: isSmall ? 16 : 18, marginRight: 4 }}>🪙</ThemedText>
            <ThemedText variant="h3" style={{ color: colors.warning }}>{gold}</ThemedText>
          </View>
          {skillPoints > 0 && (
            <View style={{ 
              backgroundColor: colors.warning + '20', 
              paddingHorizontal: spacing.md, 
              paddingVertical: spacing.xs, 
              borderRadius: 12,
              marginTop: spacing.sm 
            }}>
              <ThemedText style={{ color: colors.warning, fontWeight: '700', fontSize: isSmall ? 12 : 14 }}>
                ⭐ {skillPoints} Skill Point{skillPoints > 1 ? 's' : ''}
              </ThemedText>
            </View>
          )}
        </Card>

        {/* Level Progress */}
        <LevelProgress />

        {/* Stats */}
        <Card style={{ marginBottom: spacing.lg }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md }}>
            <Ionicons name="stats-chart" size={20} color={colors.primary} style={{ marginRight: spacing.sm }} />
            <ThemedText variant="h2">Stats</ThemedText>
          </View>
          
          {Object.entries(stats).map(([stat, value]) => {
          const currentLevel = value;
          const completionsNeeded = 5 * currentLevel;
          const statCompletions = statCompletionsMap[stat] || 0;
          // Calculate completions from previous levels
          let completionsForPreviousLevels = 0;
          for (let i = 1; i < currentLevel; i++) {
            completionsForPreviousLevels += 5 * i;
          }

          const neededForThisLevel = 5 * currentLevel;

          // If skill points skipped levels, adjust so we don't show negative
          const rawProgress = statCompletions - completionsForPreviousLevels;
          const displayProgress = rawProgress < 0 
            ? statCompletions  // Skill points used, show actual completions
            : Math.min(rawProgress, neededForThisLevel);

          const progressPercent = neededForThisLevel > 0 
            ? Math.round((displayProgress / neededForThisLevel) * 100) 
            : 0;
          return (
            <View key={stat} style={{ marginBottom: spacing.sm }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <ThemedText style={{ fontSize: 20, marginRight: spacing.sm }}>{STAT_ICONS[stat]}</ThemedText>
                  <View style={{ flex: 1 }}>
                    <ThemedText variant="body" style={{ fontWeight: '700', fontSize: 14 }} numberOfLines={1}>
                      {STAT_NAMES[stat]}
                    </ThemedText>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: spacing.sm }}>
                  <ThemedText variant="body" style={{ color: colors.primary, fontWeight: '700', fontSize: 16, marginRight: spacing.xs }}>
                    Lv.{value}
                  </ThemedText>
                  {skillPoints > 0 && (
                    <TouchableOpacity
                      onPress={() => levelUpStat(stat as any)}
                      style={{
                        backgroundColor: colors.primary,
                        width: 24, height: 24, borderRadius: 12,
                        justifyContent: 'center', alignItems: 'center',
                      }}
                    >
                      <Ionicons name="add" size={16} color="#FFF" />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
              {/* Progress bar */}
              <View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 }}>
                  <ThemedText variant="caption" color="textSecondary">
                    {displayProgress}/{neededForThisLevel}
                  </ThemedText>
                  <ThemedText variant="caption" color="textSecondary">
                    {progressPercent}%
                  </ThemedText>
                </View>
                <View style={{ height: 4, backgroundColor: colors.border, borderRadius: 2, overflow: 'hidden' }}>
                  <View style={{
                    height: '100%',
                    width: `${progressPercent}%`,
                    backgroundColor: colors.primary,
                    borderRadius: 2,
                  }} />
                </View>
              </View>
            </View>
          );
        })}
        </Card>

        {/* Achievements */}
        <AchievementsList />
      </ScrollView>
    </SafeAreaWrapper>
  );
};