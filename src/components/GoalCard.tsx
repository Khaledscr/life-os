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
            <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs }}>
  
              {goal.targetDate && (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: spacing.xs }}>
                  {(() => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const target = new Date(goal.targetDate);
                    target.setHours(0, 0, 0, 0);
                    const diffDays = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                    
                    if (goal.completed) {
                      return (
                        <Badge text="Completed" color={colors.success} icon="✅" />
                      );
                    } else if (diffDays < 0) {
                      return (
                        <Badge text={`Overdue by ${Math.abs(diffDays)} days`} color={colors.error} icon="⚠️" />
                      );
                    } else if (diffDays === 0) {
                      return (
                        <Badge text="Due today!" color={colors.warning} icon="📅" />
                      );
                    } else if (diffDays <= 3) {
                      return (
                        <Badge text={`${diffDays} days left`} color={colors.warning} icon="⏰" />
                      );
                    } else {
                      return (
                        <Badge text={`Due ${target.toLocaleDateString()}`} color={colors.accent} icon="📅" />
                      );
                    }
                  })()}
                </View>
              )}
              {linkedHabitsCount > 0 && (
                <ThemedText variant="caption" color="textSecondary">
                  🔗 {linkedHabitsCount} habit{linkedHabitsCount > 1 ? 's' : ''}
                </ThemedText>
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>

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