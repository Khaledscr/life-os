import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaWrapper } from '../src/components/SafeAreaWrapper';
import { ThemedView } from '../src/components/ThemedView';
import { ThemedText } from '../src/components/ThemedText';
import { useTheme } from '../src/theme/ThemeContext';
import { useHabitStore } from '../src/store/useHabitStore';
import { useGoalStore } from '../src/store/useGoalStore';
import { calculateGoalProgress } from '../src/utils/progress';

export default function DailyReviewScreen() {
  const { colors, spacing } = useTheme();
  
  const habits = useHabitStore(state => state.habits);
  const getStreak = useHabitStore(state => state.getStreak);
  const allGoals = useGoalStore(state => state.goals);

  // Compute active goals outside of selector
  const activeGoals = React.useMemo(() => 
    allGoals.filter(g => !g.completed),
    [allGoals]
  );

  const today = new Date().toISOString().split('T')[0];
  const todayDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const completedToday = habits.filter(h => h.completions.includes(today));
  const totalHabits = habits.length;
  const completionRate = totalHabits > 0 ? Math.round((completedToday.length / totalHabits) * 100) : 0;

  const goalsProgress = React.useMemo(() => 
    activeGoals.map(goal => calculateGoalProgress(goal, habits)),
    [activeGoals, habits]
  );

  const getMotivationalMessage = () => {
    if (completionRate === 100 && totalHabits > 0) return "Perfect day! 🎉 You completed all your habits!";
    if (completionRate >= 75) return "Great progress today! Almost there! 💪";
    if (completionRate >= 50) return "Good job! Keep the momentum going! 👍";
    if (completionRate > 0) return "You've started! Every bit counts! 🌟";
    return "Ready to start your day? Let's build some habits! 🚀";
  };

  const motivationColor = completionRate === 100 ? colors.success :
    completionRate >= 50 ? colors.primary :
    colors.secondary;

  return (
    <SafeAreaWrapper>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <ThemedView style={{ marginBottom: spacing.lg }}>
          <ThemedText variant="h1" style={{ marginBottom: spacing.xs }}>
            Daily Review
          </ThemedText>
          <ThemedText variant="body" color="textSecondary">
            {todayDate}
          </ThemedText>
        </ThemedView>

        <ThemedView
          variant="surface"
          style={{
            padding: spacing.lg,
            borderRadius: 12,
            marginBottom: spacing.lg,
            borderLeftWidth: 4,
            borderLeftColor: motivationColor,
          }}
        >
          <ThemedText variant="h2" style={{ textAlign: 'center' }}>
            {getMotivationalMessage()}
          </ThemedText>
        </ThemedView>

        <ThemedView variant="surface" style={{ padding: spacing.lg, borderRadius: 12, marginBottom: spacing.lg }}>
          <ThemedText variant="h2" style={{ marginBottom: spacing.md }}>
            Today's Progress
          </ThemedText>
          
          <View style={{ marginBottom: spacing.md }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs }}>
              <ThemedText variant="body">{completionRate}%</ThemedText>
              <ThemedText variant="body">{completedToday.length}/{totalHabits} habits</ThemedText>
            </View>
            <View style={{ height: 12, backgroundColor: colors.border, borderRadius: 6, overflow: 'hidden' }}>
              <View
                style={{
                  height: '100%',
                  width: `${completionRate}%`,
                  backgroundColor: completionRate === 100 ? colors.success : colors.primary,
                  borderRadius: 6,
                }}
              />
            </View>
          </View>

          {habits.length > 0 ? habits.map((habit) => {
            const isCompleted = habit.completions.includes(today);
            return (
              <View
                key={habit.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: spacing.sm,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.border,
                }}
              >
                <View
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    backgroundColor: isCompleted ? colors.success : colors.border,
                    marginRight: spacing.sm,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <ThemedText style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '700' }}>
                    {isCompleted ? '✓' : ''}
                  </ThemedText>
                </View>
                <View style={{ flex: 1 }}>
                  <ThemedText
                    variant="body"
                    style={{
                      textDecorationLine: isCompleted ? 'line-through' : 'none',
                      opacity: isCompleted ? 0.6 : 1,
                    }}
                  >
                    {habit.title}
                  </ThemedText>
                </View>
                <ThemedText variant="caption" color="textSecondary">
                  {getStreak(habit.id)} 🔥
                </ThemedText>
              </View>
            );
          }) : (
            <ThemedText variant="body" color="textSecondary" style={{ textAlign: 'center', paddingVertical: spacing.lg }}>
              No habits created yet
            </ThemedText>
          )}
        </ThemedView>

        {goalsProgress.length > 0 && (
          <ThemedView variant="surface" style={{ padding: spacing.lg, borderRadius: 12, marginBottom: spacing.lg }}>
            <ThemedText variant="h2" style={{ marginBottom: spacing.md }}>
              Goals Progress
            </ThemedText>
            {goalsProgress.map((progress) => (
              <View key={progress.goalId} style={{ marginBottom: spacing.md }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs }}>
                  <ThemedText variant="body" numberOfLines={1} style={{ flex: 1 }}>
                    {progress.goalTitle}
                  </ThemedText>
                  <ThemedText variant="caption" color="textSecondary">
                    {progress.completedToday}/{progress.totalHabits}
                  </ThemedText>
                </View>
                <View style={{ height: 8, backgroundColor: colors.border, borderRadius: 4, overflow: 'hidden' }}>
                  <View
                    style={{
                      height: '100%',
                      width: `${progress.completionRate}%`,
                      backgroundColor: colors.secondary,
                      borderRadius: 4,
                    }}
                  />
                </View>
              </View>
            ))}
          </ThemedView>
        )}
      </ScrollView>
    </SafeAreaWrapper>
  );
}