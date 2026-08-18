import React, { useEffect, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaWrapper } from '../../src/components/SafeAreaWrapper';
import { ThemedView } from '../../src/components/ThemedView';
import { ThemedText } from '../../src/components/ThemedText';
import { StatCard } from '../../src/components/StatCard';
import { LevelProgress } from '../../src/components/LevelProgress';
import { XPToast } from '../../src/components/XPToast';
import { useTheme } from '../../src/theme/ThemeContext';
import { useGoalStore } from '../../src/store/useGoalStore';
import { useHabitStore } from '../../src/store/useHabitStore';
import { useGamificationStore } from '../../src/store/useGamificationStore';
import { Ionicons } from '@expo/vector-icons';
import { TodayFocus } from '../../src/components/TodayFocus';
import { LevelUpPopup } from '../../src/components/LevelUpPopup';
import { getLocalDate } from '../../src/utils/date';


export default function HomeScreen() {
  const { colors, spacing } = useTheme();
  const router = useRouter();
  const goals = useGoalStore((state) => state.goals);
  const habits = useHabitStore((state) => state.habits);
  const getStreak = useHabitStore((state) => state.getStreak);
  const { checkAchievements, perfectDayStreak, checkDailyPenalty: checkGamificationDailyPenalty } = useGamificationStore();
  const [showXP, setShowXP] = useState(false);
  const [earnedXP, setEarnedXP] = useState(0);

  const activeGoals = goals.filter((g) => !g.completed).length;
  const completedGoals = goals.filter((g) => g.completed).length;
  
  const today = getLocalDate();
  const todayDay = new Date().getDay();


  const isHabitScheduledForDay = (habit: typeof habits[0], day: number) => {
    switch (habit.frequency) {
      case 'daily': return true;
      case 'weekly': return day === 1;
      case 'custom': return habit.customFrequencyDays.includes(day);
      default: return true;
    }
  };

  const todaysHabits = habits.filter(h => isHabitScheduledForDay(h, todayDay));
  const completedToday = todaysHabits.filter(h => h.completions.includes(today)).length;
  const totalToday = todaysHabits.length;
  const bestStreak = habits.reduce((max, h) => Math.max(max, getStreak(h.id)), 0);

  // Check achievements when habits change
  useEffect(() => {
    const totalCompletions = habits.reduce((sum, h) => sum + h.completions.length, 0);
    const perfectDays = completedToday === totalToday && totalToday > 0 ? 1 : 0;
    
    checkAchievements({
      totalCompletions,
      bestStreak,
      habitsCount: habits.length,
      perfectDays,
    });

    // Update perfect day streak
    const store = useGamificationStore.getState();
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    // Reset streak if missed yesterday AND not perfect today
    if (store.lastActiveDate && store.lastActiveDate !== today && store.lastActiveDate !== yesterdayStr) {
      if (completedToday < totalToday || totalToday === 0) {
        useGamificationStore.setState({ perfectDayStreak: 0, lastActiveDate: '' });
      }
    }

    if (completedToday === totalToday && totalToday > 0 && store.lastActiveDate !== today) {
      // All completed = increase streak
      useGamificationStore.setState({ 
        perfectDayStreak: store.perfectDayStreak + 1,
        lastActiveDate: today 
      });
    } else if (completedToday < totalToday && store.lastActiveDate === today) {
      // Was perfect but now incomplete = decrease streak
      useGamificationStore.setState({ 
        perfectDayStreak: Math.max(0, store.perfectDayStreak - 1),
        lastActiveDate: '' 
      });
    }
  }, [habits, completedToday, totalToday, bestStreak]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaWrapper>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        {/* Greeting */}
        <ThemedView style={{ marginBottom: spacing.sm }}>
          <ThemedText variant="h1" style={{ marginBottom: 4 }}>
            {getGreeting()} 👋
          </ThemedText>
          <ThemedText variant="body" color="textSecondary">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </ThemedText>
        </ThemedView>

        <TodayFocus />

        {/* Level Progress */}
        <LevelProgress />

        {/* Stats Grid */}
        <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg }}>
          <StatCard
            title="Today's Habits"
            value={`${completedToday}/${totalToday}`}
            subtitle="Done"
            icon="checkmark-circle"
            color={colors.primary}
          />
          <StatCard
            title="Perfect Days"
            value={`${perfectDayStreak}`}
            subtitle="In a row"
            icon="flame"
            color={colors.success}
          />
        </View>

        <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg }}>
          <StatCard
            title="Active Goals"
            value={activeGoals}
            subtitle="In progress"
            icon="flag"
            color={colors.secondary}
          />
          <StatCard
            title="Completed"
            value={completedGoals}
            subtitle="Achieved"
            icon="trophy"
            color={colors.warning}
          />
        </View>

        {/* Quick Actions */}
        <ThemedText variant="h2" style={{ marginBottom: spacing.md }}>
          Quick Actions
        </ThemedText>
        
        <TouchableOpacity onPress={() => router.push('/goals')} style={{ marginBottom: spacing.sm }}>
          <ThemedView variant="surface" style={{ padding: spacing.md, borderRadius: 16, flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: colors.primary + '15', justifyContent: 'center', alignItems: 'center', marginRight: spacing.md }}>
              <Ionicons name="flag" size={24} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText variant="h3">Goals</ThemedText>
              <ThemedText variant="caption" color="textSecondary">Manage your goals</ThemedText>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </ThemedView>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/habits')} style={{ marginBottom: spacing.sm }}>
          <ThemedView variant="surface" style={{ padding: spacing.md, borderRadius: 16, flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: colors.success + '15', justifyContent: 'center', alignItems: 'center', marginRight: spacing.md }}>
              <Ionicons name="repeat" size={24} color={colors.success} />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText variant="h3">Habits</ThemedText>
              <ThemedText variant="caption" color="textSecondary">Track daily habits</ThemedText>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </ThemedView>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/achievements')}>
          <ThemedView variant="surface" style={{ padding: spacing.md, borderRadius: 16, flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: colors.warning + '15', justifyContent: 'center', alignItems: 'center', marginRight: spacing.md }}>
              <Ionicons name="trophy" size={24} color={colors.warning} />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText variant="h3">Progress</ThemedText>
              <ThemedText variant="caption" color="textSecondary">Achievements & XP</ThemedText>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </ThemedView>
        </TouchableOpacity>
      </ScrollView>

      {/* XP Toast */}
      <XPToast xp={earnedXP} visible={showXP} onHide={() => setShowXP(false)} />

        <LevelUpPopup />
    </SafeAreaWrapper>
  );
};
