import React, { useCallback, useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Card } from './Card';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { useHabitStore } from '../store/useHabitStore';
import { useGoalStore } from '../store/useGoalStore';
import { useGamificationStore } from '../store/useGamificationStore';
import { Ionicons } from '@expo/vector-icons';
import { getLocalDate } from '../utils/date';

export const TodayFocus: React.FC = () => {
  const { colors, spacing } = useTheme();
  const habits = useHabitStore((state) => state.habits);
  const toggleCompletion = useHabitStore((state) => state.toggleCompletion);
  const allGoals = useGoalStore((state) => state.goals);
  const goals = React.useMemo(() => allGoals.filter(g => !g.completed), [allGoals]);
  const addXP = useGamificationStore((state) => state.addXP);

  const today = getLocalDate();
  const todayDay = new Date().getDay(); // 0=Sun, 1=Mon, ...

  // Filter habits that are scheduled for today
  const isHabitScheduledForToday = (habit: typeof habits[0]) => {
    switch (habit.frequency) {
      case 'daily':
        return true;
      case 'weekly':
        return todayDay === 1; // Monday only
      case 'custom':
        return habit.customFrequencyDays.includes(todayDay);
      default:
        return true;
    }
  };

  const todaysHabits = habits.filter(h => isHabitScheduledForToday(h));
  const unfinishedHabits = todaysHabits.filter(h => !h.completions.includes(today));
  const completedHabits = todaysHabits.filter(h => h.completions.includes(today));

  const urgentGoals = goals.filter(g => {
    if (!g.targetDate) return false;
    const target = new Date(g.targetDate);
    const now = new Date();
    const diffDays = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays <= 2;
  });

  const totalToday = todaysHabits.length;
  const doneToday = completedHabits.length;
  const progressPercent = totalToday > 0 ? Math.round((doneToday / totalToday) * 100) : 0;

  const handleComplete = useCallback((habitId: string) => {
    toggleCompletion(habitId, today);
    addXP(10);
  }, [today, toggleCompletion, addXP]);

  // Hide if nothing to show
  if (totalToday === 0 && urgentGoals.length === 0) {
    return (
      <Card style={{ marginBottom: spacing.lg }}>
        <View style={{ alignItems: 'center', paddingVertical: spacing.md }}>
          <Ionicons name="sunny" size={40} color={colors.warning} />
          <ThemedText variant="h3" style={{ marginTop: spacing.sm, textAlign: 'center' }}>
            No tasks for today
          </ThemedText>
          <ThemedText variant="body" color="textSecondary" style={{ textAlign: 'center', marginTop: spacing.xs }}>
            Create habits to track your daily progress
          </ThemedText>
        </View>
      </Card>
    );
  }

  return (
    <Card style={{ marginBottom: spacing.lg }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md }}>
        <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: colors.warning + '20', justifyContent: 'center', alignItems: 'center', marginRight: spacing.md }}>
          <Ionicons name="today" size={22} color={colors.warning} />
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText variant="h3">Today's Focus</ThemedText>
          <ThemedText variant="caption" color="textSecondary">
            {doneToday} of {totalToday} completed
          </ThemedText>
        </View>
        <View style={{ backgroundColor: progressPercent === 100 ? colors.success + '20' : colors.warning + '20', paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: 20 }}>
          <ThemedText variant="label" style={{ color: progressPercent === 100 ? colors.success : colors.warning, fontWeight: '700' }}>
            {progressPercent}%
          </ThemedText>
        </View>
      </View>

      {/* Progress Bar */}
      {totalToday > 0 && (
        <View style={{ height: 6, backgroundColor: colors.border, borderRadius: 3, overflow: 'hidden', marginBottom: spacing.md }}>
          <View
            style={{
              height: '100%',
              width: `${progressPercent}%`,
              backgroundColor: progressPercent === 100 ? colors.success : colors.primary,
              borderRadius: 3,
            }}
          />
        </View>
      )}

      {/* Unfinished Habits */}
      {unfinishedHabits.length > 0 && (
        <View style={{ marginBottom: spacing.md }}>
          <ThemedText variant="label" style={{ marginBottom: spacing.sm, color: colors.error }}>
            🔴 To Complete
          </ThemedText>
          {unfinishedHabits.map((habit) => (
            <TouchableOpacity
              key={habit.id}
              onPress={() => handleComplete(habit.id)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: spacing.sm,
                borderBottomWidth: 1,
                borderBottomColor: colors.border + '50',
              }}
              activeOpacity={0.7}
            >
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  borderWidth: 2,
                  borderColor: colors.textTertiary,
                  marginRight: spacing.sm,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              />
              <ThemedText variant="body" style={{ flex: 1 }} numberOfLines={1}>
                {habit.title}
              </ThemedText>
              <Ionicons name="checkmark-circle-outline" size={20} color={colors.success} />
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Completed Habits */}
      {completedHabits.length > 0 && (
        <View style={{ marginBottom: urgentGoals.length > 0 ? spacing.md : 0 }}>
          <ThemedText variant="label" style={{ marginBottom: spacing.sm, color: colors.success }}>
            ✅ Completed
          </ThemedText>
          {completedHabits.map((habit) => (
            <View
              key={habit.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: spacing.xs,
              }}
            >
              <Ionicons name="checkmark-circle" size={18} color={colors.success} style={{ marginRight: spacing.sm }} />
              <ThemedText
                variant="body"
                color="textSecondary"
                style={{ textDecorationLine: 'line-through', flex: 1 }}
                numberOfLines={1}
              >
                {habit.title}
              </ThemedText>
            </View>
          ))}
        </View>
      )}

      {/* Urgent Goals */}
      {urgentGoals.length > 0 && (
        <View>
          <View style={{ height: 1, backgroundColor: colors.border, marginBottom: spacing.sm }} />
          <ThemedText variant="label" style={{ marginBottom: spacing.sm, color: colors.error }}>
            ⚠️ Due Soon
          </ThemedText>
          {urgentGoals.map((goal) => {
            const target = new Date(goal.targetDate!);
            const now = new Date();
            const diffDays = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
            
            return (
              <View
                key={goal.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: spacing.xs,
                }}
              >
                <Ionicons
                  name={diffDays < 0 ? 'alert-circle' : 'time'}
                  size={16}
                  color={diffDays < 0 ? colors.error : colors.warning}
                  style={{ marginRight: spacing.sm }}
                />
                <ThemedText variant="body" style={{ flex: 1 }} numberOfLines={1}>
                  {goal.title}
                </ThemedText>
                <ThemedText 
                  variant="caption" 
                  style={{ color: diffDays < 0 ? colors.error : colors.warning }}
                >
                  {diffDays < 0 ? `${Math.abs(diffDays)}d overdue` : diffDays === 0 ? 'Today!' : `${diffDays}d left`}
                </ThemedText>
              </View>
            );
          })}
        </View>
      )}

      {/* All Done Message */}
      {progressPercent === 100 && totalToday > 0 && (
        <View style={{ alignItems: 'center', paddingVertical: spacing.sm, marginTop: spacing.sm }}>
          <ThemedText style={{ fontSize: 32 }}>🎉</ThemedText>
          <ThemedText variant="h3" style={{ color: colors.success, marginTop: spacing.xs }}>
            All done for today!
          </ThemedText>
        </View>
      )}
    </Card>
  );
};