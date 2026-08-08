import React, { useState } from 'react';
import { TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { useHabitStore } from '../store/useHabitStore';
import { useGoalStore } from '../store/useGoalStore';
import { useAIStore } from '../store/useAIStore';
import { analyzeHabits, suggestHabit } from '../services/aiService';
import { Ionicons } from '@expo/vector-icons';

export const AIAnalysis: React.FC = () => {
  const { colors, spacing } = useTheme();
  const habits = useHabitStore((state) => state.habits);
  const getStreak = useHabitStore((state) => state.getStreak);
  const { lastAnalysis, lastAnalysisDate, setAnalysis, clearAnalysis } = useAIStore();
  const [loading, setLoading] = useState(false);
  const [analysis, setLocalAnalysis] = useState(lastAnalysis);

  // Hide entire component if no habits and no analysis
  if (habits.length === 0 && !analysis) {
    return null;
  }

  const handleAnalyze = async () => {
    if (habits.length === 0) return;
    
    setLoading(true);
    try {
      const habitData = habits.map(h => ({
        title: h.title,
        streak: getStreak(h.id),
        completions: h.completions,
      }));

      const result = await analyzeHabits(habitData);
      setLocalAnalysis(result);
      setAnalysis(result);
    } catch (error: any) {
      setLocalAnalysis(error.userMessage || 'Analysis failed. Try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setLocalAnalysis(null);
    clearAnalysis();
  };

  const today = new Date().toISOString().split('T')[0];
  const wasAnalyzedToday = lastAnalysisDate?.split('T')[0] === today;

  return (
    <ThemedView variant="surface" style={{ padding: spacing.lg, borderRadius: 16, marginBottom: spacing.lg }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: colors.primary + '20',
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: spacing.md,
          }}
        >
          <Ionicons name="bulb" size={22} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText variant="h3">Habit Coach</ThemedText>
        </View>
        {/* Clear button */}
        {analysis && (
          <TouchableOpacity onPress={handleClear}>
            <Ionicons name="close-circle" size={22} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      {/* Analysis Result */}
      {analysis && (
        <ThemedView
          style={{
            backgroundColor: colors.success + '10',
            padding: spacing.md,
            borderRadius: 12,
            marginBottom: spacing.md,
          }}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <ThemedText variant="caption" color="textSecondary">
              {wasAnalyzedToday ? "Today's Analysis" : "Last Analysis"}
            </ThemedText>
          </View>
          <ThemedText variant="body">{analysis}</ThemedText>
        </ThemedView>
      )}

      {/* Analyze Button */}
      {habits.length > 0 && (
        <TouchableOpacity
          onPress={handleAnalyze}
          disabled={loading}
          style={{
            backgroundColor: loading ? colors.border : colors.primary,
            padding: spacing.md,
            borderRadius: 12,
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
          }}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" style={{ marginRight: spacing.sm }} />
          ) : (
            <Ionicons name="analytics" size={18} color="#FFFFFF" style={{ marginRight: spacing.sm }} />
          )}
          <ThemedText variant="body" style={{ color: '#FFFFFF', fontWeight: '600' }}>
            {loading ? 'Analyzing...' : wasAnalyzedToday ? 'Re-analyze My Habits' : 'Analyze My Habits'}
          </ThemedText>
        </TouchableOpacity>
      )}

      {/* Suggest New Habit Button */}
      {analysis && habits.length > 0 && (
        <TouchableOpacity
          onPress={async () => {
            const goals = useGoalStore.getState().goals.map(g => g.title);
            const existingHabits = habits.map(h => h.title);
            const suggestion = await suggestHabit(goals, existingHabits);
            const currentAnalysis = analysis || '';
            const updatedAnalysis = currentAnalysis + `\n\n💡 Try this habit: ${suggestion}`;
            setLocalAnalysis(updatedAnalysis);
            setAnalysis(updatedAnalysis);
          }}
          style={{
            backgroundColor: colors.secondary,
            padding: spacing.sm,
            borderRadius: 8,
            alignItems: 'center',
            marginTop: spacing.sm,
          }}
        >
          <ThemedText variant="label" style={{ color: '#FFFFFF' }}>
            💡 Suggest a New Habit
          </ThemedText>
        </TouchableOpacity>
      )}
    </ThemedView>
  );
};