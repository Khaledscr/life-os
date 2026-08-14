import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { Goal } from '../types/goal';
import { Badge } from './Badge';

interface GoalCardProps {
  goal: Goal;
  onPress: (goal: Goal) => void;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  linkedHabitsCount?: number;
}

export const GoalCard: React.FC<GoalCardProps> = ({
  goal,
  onPress,
  onToggleComplete,
  onDelete,
  linkedHabitsCount = 0,
}) => {
  const { colors, spacing } = useTheme();

  return (
    <ThemedView
      variant="surface"
      style={{
        padding: spacing.md,
        borderRadius: 12,
        marginBottom: spacing.sm,
        borderLeftWidth: 4,
        borderLeftColor: goal.completed ? colors.success : colors.primary,
      }}
    >
      <TouchableOpacity onPress={() => onPress(goal)}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ flex: 1 }}>
            <ThemedText
              variant="h3"
              style={{
                textDecorationLine: goal.completed ? 'line-through' : 'none',
                opacity: goal.completed ? 0.6 : 1,
              }}
            >
              {goal.title}
            </ThemedText>
            {goal.description ? (
              <ThemedText
                variant="body"
                color="textSecondary"
                numberOfLines={2}
                style={{ marginTop: spacing.xs }}
              >
                {goal.description}
              </ThemedText>
            ) : null}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.xs }}>
              {goal.targetDate && (
                (() => {
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);
                  const target = new Date(goal.targetDate);
                  target.setHours(0, 0, 0, 0);
                  const diffDays = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                  
                  if (goal.completed) {
                    return <Badge text="Completed" color={colors.success} icon="✅" />;
                  } else if (diffDays < 0) {
                    return <Badge text={`Overdue by ${Math.abs(diffDays)} days`} color={colors.error} icon="⚠️" />;
                  } else if (diffDays === 0) {
                    return <Badge text="Due today!" color={colors.warning} icon="📅" />;
                  } else if (diffDays <= 3) {
                    return <Badge text={`${diffDays} days left`} color={colors.warning} icon="⏰" />;
                  } else {
                    return <Badge text={`Due ${target.toLocaleDateString()}`} color={colors.accent} icon="📅" />;
                  }
                })()
              )}
              {linkedHabitsCount > 0 && (
                <Badge text={`${linkedHabitsCount} habit${linkedHabitsCount > 1 ? 's' : ''}`} color={colors.secondary} icon="🔗" />
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>

      {/* Progress Bar - OUTSIDE TouchableOpacity */}
      {goal.trackProgress && goal.targetValue > 0 && (
      <View style={{ marginTop: spacing.sm }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
          <ThemedText variant="caption" color="textSecondary">Progress</ThemedText>
          <ThemedText variant="caption" style={{ fontWeight: '700', color: colors.primary }}>
            {goal.targetValue !== goal.startValue 
              ? Math.round(((goal.currentValue - goal.startValue) / (goal.targetValue - goal.startValue)) * 100)
              : 0}%
          </ThemedText>
        </View>
        <View style={{ height: 8, backgroundColor: colors.border, borderRadius: 4, overflow: 'hidden' }}>
          <View style={{
            height: '100%',
            width: `${goal.targetValue !== goal.startValue 
              ? Math.min(100, Math.max(0, Math.round(((goal.currentValue - goal.startValue) / (goal.targetValue - goal.startValue)) * 100)))
              : 0}%`,
            backgroundColor: goal.currentValue >= goal.targetValue ? colors.success : colors.primary,
            borderRadius: 4,
          }} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 }}>
          <ThemedText variant="caption" color="textSecondary">{goal.startValue} → {goal.currentValue} {goal.unit}</ThemedText>
          <ThemedText variant="caption" color="textSecondary">🎯 {goal.targetValue} {goal.unit}</ThemedText>
        </View>
      </View>
    )}

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          marginTop: spacing.sm,
          gap: spacing.sm,
        }}
      >
        <TouchableOpacity
          onPress={() => onToggleComplete(goal.id)}
          style={{
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.xs,
            borderRadius: 8,
            backgroundColor: goal.completed ? colors.warning : colors.success,
          }}
        >
          <ThemedText variant="label" style={{ color: '#FFFFFF' }}>
            {goal.completed ? 'Undo' : 'Complete'}
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onDelete(goal.id)}
          style={{
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.xs,
            borderRadius: 8,
            backgroundColor: colors.error,
          }}
        >
          <ThemedText variant="label" style={{ color: '#FFFFFF' }}>
            Delete
          </ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
};