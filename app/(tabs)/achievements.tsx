import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaWrapper } from '../../src/components/SafeAreaWrapper';
import { LevelProgress } from '../../src/components/LevelProgress';
import { AchievementsList } from '../../src/components/AchievementsList';
import { useTheme } from '../../src/theme/ThemeContext';

export default function AchievementsScreen() {
  const { spacing } = useTheme();

  return (
    <SafeAreaWrapper>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <LevelProgress />
        <AchievementsList />
      </ScrollView>
    </SafeAreaWrapper>
  );
};