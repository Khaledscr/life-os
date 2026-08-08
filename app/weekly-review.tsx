import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaWrapper } from '../src/components/SafeAreaWrapper';
import { ThemedView } from '../src/components/ThemedView';
import { ThemedText } from '../src/components/ThemedText';
import { useTheme } from '../src/theme/ThemeContext';
import { useHabitStore } from '../src/store/useHabitStore';
import { calculateWeeklyStats, WEEKDAYS_SHORT } from '../src/utils/progress';

export default function WeeklyReviewScreen() {
  const { colors, spacing } = useTheme();
  const habits = useHabitStore(state => state.habits);
  const weeklyStats = calculateWeeklyStats(habits);

  const getDayName = (dateStr: string) => {
    const date = new Date(dateStr);
    return WEEKDAYS_SHORT[date.getDay()];
  };

  const weekDays: Array<{
    date: string;
    dayName: string;
    completions: number;
    isToday: boolean;
  }> = [];
  
  const startDate = new Date(weeklyStats.startDate);
  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    const dayStats = habits.reduce((count, habit) => count + (habit.completions.includes(dateStr) ? 1 : 0), 0);
    weekDays.push({
      date: dateStr,
      dayName: WEEKDAYS_SHORT[date.getDay()],
      completions: dayStats,
      isToday: dateStr === new Date().toISOString().split('T')[0],
    });
  }

  const maxCompletions = Math.max(...weekDays.map(d => d.completions), 1);

  return (
    <SafeAreaWrapper>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <ThemedText variant="h1" style={{ marginBottom: spacing.lg }}>
          Weekly Review
        </ThemedText>

        <ThemedView variant="surface" style={{ padding: spacing.lg, borderRadius: 12, marginBottom: spacing.lg }}>
          <ThemedText variant="h2" style={{ marginBottom: spacing.md }}>
            This Week
          </ThemedText>
          <ThemedText variant="body" color="textSecondary" style={{ marginBottom: spacing.md }}>
            {weeklyStats.startDate} to {weeklyStats.endDate}
          </ThemedText>

          <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md }}>
            <View style={{ flex: 1, backgroundColor: colors.primary + '20', padding: spacing.md, borderRadius: 8, alignItems: 'center' }}>
              <ThemedText variant="h2">{weeklyStats.totalCompletions}</ThemedText>
              <ThemedText variant="caption">Total Done</ThemedText>
            </View>
            <View style={{ flex: 1, backgroundColor: colors.success + '20', padding: spacing.md, borderRadius: 8, alignItems: 'center' }}>
              <ThemedText variant="h2">{weeklyStats.perfectDays}</ThemedText>
              <ThemedText variant="caption">Perfect Days</ThemedText>
            </View>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120, marginTop: spacing.md }}>
            {weekDays.map((day) => {
              const height = (day.completions / maxCompletions) * 100;
              
              return (
                <View key={day.date} style={{ alignItems: 'center', flex: 1 }}>
                  <ThemedText variant="caption" style={{ marginBottom: spacing.xs }}>
                    {day.completions}
                  </ThemedText>
                  <View
                    style={{
                      width: 28,
                      height: `${Math.max(height, 4)}%`,
                      backgroundColor: day.isToday ? colors.primary : colors.secondary,
                      borderRadius: 4,
                      opacity: day.completions > 0 ? 1 : 0.3,
                    }}
                  />
                  <ThemedText
                    variant="label"
                    style={{
                      marginTop: spacing.xs,
                      fontWeight: day.isToday ? '700' : '400',
                      color: day.isToday ? colors.primary : colors.textSecondary,
                    }}
                  >
                    {day.dayName}
                  </ThemedText>
                </View>
              );
            })}
          </View>
        </ThemedView>

        <ThemedView variant="surface" style={{ padding: spacing.lg, borderRadius: 12, marginBottom: spacing.lg }}>
          <ThemedText variant="h2" style={{ marginBottom: spacing.md }}>
            Habit Breakdown
          </ThemedText>
          {weeklyStats.habitStats.length > 0 ? (
            weeklyStats.habitStats.map((stat) => (
              <View
                key={stat.habitId}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingVertical: spacing.sm,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.border,
                }}
              >
                <View style={{ flex: 1 }}>
                  <ThemedText variant="body">{stat.habitTitle}</ThemedText>
                  <ThemedText variant="caption" color="textSecondary">
                    {stat.completions}/7 days
                  </ThemedText>
                </View>
                <ThemedText variant="body" style={{ fontWeight: '600' }}>
                  {stat.streak} 🔥
                </ThemedText>
              </View>
            ))
          ) : (
            <ThemedText variant="body" color="textSecondary" style={{ textAlign: 'center', paddingVertical: spacing.lg }}>
              No habits tracked this week
            </ThemedText>
          )}
        </ThemedView>
      </ScrollView>
    </SafeAreaWrapper>
  );
}