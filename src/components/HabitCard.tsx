import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Card } from './Card';
import { Badge } from './Badge';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { Habit } from '../types/habit';
import { Ionicons } from '@expo/vector-icons';

interface HabitCardProps {
  habit: Habit;
  streak: number;
  isCompletedToday: boolean;
  onPress: (habit: Habit) => void;
  onToggleToday: (habitId: string) => void;
  onDelete: (habitId: string) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({
  habit,
  streak,
  isCompletedToday,
  onPress,
  onToggleToday,
  onDelete,
}) => {
  const { colors, spacing } = useTheme();

  const getFrequencyText = () => {
    switch (habit.frequency) {
      case 'daily': return 'Daily';
      case 'weekly': return 'Weekly';
      case 'custom': 
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        return habit.customFrequencyDays.map(d => days[d]).join(', ');
    }
  };

  return (
    <Card style={{ marginBottom: spacing.sm }}>
      <TouchableOpacity onPress={() => onPress(habit)} activeOpacity={0.7}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {/* Completion Circle */}
          <TouchableOpacity
            onPress={() => onToggleToday(habit.id)}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: isCompletedToday ? colors.success : colors.border,
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: spacing.md,
              borderWidth: 2,
              borderColor: isCompletedToday ? colors.success : colors.textTertiary,
            }}
          >
            {isCompletedToday && (
              <Ionicons name="checkmark" size={22} color="#FFFFFF" />
            )}
          </TouchableOpacity>

          {/* Content */}
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
              <ThemedText
                variant="h3"
                style={{
                  textDecorationLine: isCompletedToday ? 'line-through' : 'none',
                  opacity: isCompletedToday ? 0.5 : 1,
                  flex: 1,
                }}
                numberOfLines={1}
              >
                {habit.title}
              </ThemedText>
            </View>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: spacing.sm }}>
              <Badge text={getFrequencyText()} color={colors.accent} />
              {streak > 0 && (
                <Badge text={`${streak} day streak`} color={colors.warning} icon="🔥" />
              )}
            </View>
          </View>

          {/* Delete */}
          <TouchableOpacity
            onPress={() => onDelete(habit.id)}
            style={{ padding: spacing.xs, marginLeft: spacing.sm }}
          >
            <Ionicons name="trash" size={18} color={colors.textTertiary} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Card>
  );
};