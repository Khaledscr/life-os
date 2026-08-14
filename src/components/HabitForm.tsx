import React, { useState, useEffect } from 'react';
import {
  Modal,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { Habit, CreateHabitInput, WEEKDAYS } from '../types/habit';

interface HabitFormProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (input: CreateHabitInput) => void;
  initialData?: Habit;
  availableGoals: Array<{ id: string; title: string }>;
}

export const HabitForm: React.FC<HabitFormProps> = ({
  visible,
  onClose,
  onSubmit,
  initialData,
  availableGoals,
}) => {
  const { colors, spacing } = useTheme();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'custom'>('daily');
  const [customDays, setCustomDays] = useState<number[]>([]);
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);
  const [statType, setStatType] = useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      if (initialData) {
        setTitle(initialData.title);
        setDescription(initialData.description || '');
        setFrequency(initialData.frequency || 'daily');
        setCustomDays(initialData.customFrequencyDays || []);
        setSelectedGoalId(initialData.goalId);
        setStatType(initialData.statType || null);
      } else {
        setTitle('');
        setDescription('');
        setFrequency('daily');
        setCustomDays([]);
        setSelectedGoalId(null);
        setStatType(null);
      }
    }
  }, [visible]);

  const handleSubmit = () => {
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      frequency,
      customFrequencyDays: frequency === 'custom' ? customDays : [],
      goalId: selectedGoalId,
      statType: statType as Habit['statType'] || null,
    });

    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={{ flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <ThemedView variant="surface" style={{ margin: spacing.lg, borderRadius: 16, padding: spacing.lg, maxHeight: '90%' }}>
            <ScrollView>
              <ThemedText variant="h2" style={{ marginBottom: spacing.lg }}>
                {initialData ? 'Edit Habit' : 'New Habit'}
              </ThemedText>

              <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>Title *</ThemedText>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="Enter habit title"
                placeholderTextColor={colors.textSecondary}
                style={{
                  backgroundColor: colors.background,
                  color: colors.text,
                  padding: spacing.md,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: colors.border,
                  marginBottom: spacing.md,
                  fontSize: 16,
                }}
              />

              <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>Description</ThemedText>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Enter description"
                placeholderTextColor={colors.textSecondary}
                multiline
                numberOfLines={3}
                style={{
                  backgroundColor: colors.background,
                  color: colors.text,
                  padding: spacing.md,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: colors.border,
                  marginBottom: spacing.md,
                  fontSize: 16,
                  minHeight: 80,
                  textAlignVertical: 'top',
                }}
              />

              <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>Frequency</ThemedText>
              <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md }}>
                {(['daily', 'weekly', 'custom'] as const).map((freq) => (
                  <TouchableOpacity
                    key={freq}
                    onPress={() => setFrequency(freq)}
                    style={{
                      flex: 1,
                      padding: spacing.sm,
                      borderRadius: 8,
                      backgroundColor: frequency === freq ? colors.primary : colors.border,
                      alignItems: 'center',
                    }}
                  >
                    <ThemedText
                      variant="label"
                      style={{ color: frequency === freq ? '#FFFFFF' : colors.text }}
                    >
                      {freq.charAt(0).toUpperCase() + freq.slice(1)}
                    </ThemedText>
                  </TouchableOpacity>
                ))}
              </View>

              {frequency === 'custom' && (
                <View style={{ marginBottom: spacing.md }}>
                  <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>Select Days</ThemedText>
                  <View style={{ flexDirection: 'row', gap: 4, flexWrap: 'wrap' }}>
                    {WEEKDAYS.map((day, index) => (
                      <TouchableOpacity
                        key={day}
                        onPress={() => {
                          if (customDays.includes(index)) {
                            setCustomDays(customDays.filter(d => d !== index));
                          } else {
                            setCustomDays([...customDays, index]);
                          }
                        }}
                        style={{
                          paddingHorizontal: spacing.sm,
                          paddingVertical: spacing.xs,
                          borderRadius: 8,
                          backgroundColor: customDays.includes(index) ? colors.primary : colors.border,
                        }}
                      >
                        <ThemedText
                          variant="label"
                          style={{ color: customDays.includes(index) ? '#FFFFFF' : colors.text }}
                        >
                          {day}
                        </ThemedText>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>Improves (Stat)</ThemedText>
              <View style={{ flexDirection: 'row', gap: spacing.xs, marginBottom: spacing.md, flexWrap: 'wrap' }}>
                {[
                  { key: 'strength', label: '💪 Strength', desc: 'Physical' },
                  { key: 'endurance', label: '🏃 Endurance', desc: 'Stamina' },
                  { key: 'focus', label: '🧠 Focus', desc: 'Mental' },
                  { key: 'consistency', label: '⚡ Consistency', desc: 'Routine' },
                ].map((stat) => (
                  <TouchableOpacity
                    key={stat.key}
                    onPress={() => setStatType(stat.key)}
                    style={{
                      paddingHorizontal: spacing.sm,
                      paddingVertical: spacing.xs,
                      borderRadius: 8,
                      backgroundColor: statType === stat.key ? colors.primary : colors.border,
                    }}
                  >
                    <ThemedText variant="caption" style={{ color: statType === stat.key ? '#FFF' : colors.text }}>
                      {stat.label}
                    </ThemedText>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Goal Linking */}
              {availableGoals.length > 0 && (
                <>
                  <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>
                    Link to Goal (optional)
                  </ThemedText>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.md }}>
                    <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                      <TouchableOpacity
                        onPress={() => setSelectedGoalId(null)}
                        style={{
                          paddingHorizontal: spacing.md,
                          paddingVertical: spacing.sm,
                          borderRadius: 8,
                          backgroundColor: selectedGoalId === null ? colors.primary : colors.border,
                        }}
                      >
                        <ThemedText
                          variant="label"
                          style={{ color: selectedGoalId === null ? '#FFFFFF' : colors.text }}
                        >
                          None
                        </ThemedText>
                      </TouchableOpacity>
                      {availableGoals.map((goal) => (
                        <TouchableOpacity
                          key={goal.id}
                          onPress={() => setSelectedGoalId(goal.id)}
                          style={{
                            paddingHorizontal: spacing.md,
                            paddingVertical: spacing.sm,
                            borderRadius: 8,
                            backgroundColor: selectedGoalId === goal.id ? colors.primary : colors.border,
                            maxWidth: 150,
                          }}
                        >
                          <ThemedText
                            variant="label"
                            numberOfLines={1}
                            style={{ color: selectedGoalId === goal.id ? '#FFFFFF' : colors.text }}
                          >
                            {goal.title}
                          </ThemedText>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </ScrollView>
                </>
              )}

              <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md }}>
                <TouchableOpacity
                  onPress={onClose}
                  style={{
                    flex: 1,
                    padding: spacing.md,
                    borderRadius: 8,
                    backgroundColor: colors.border,
                    alignItems: 'center',
                  }}
                >
                  <ThemedText variant="body">Cancel</ThemedText>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleSubmit}
                  style={{
                    flex: 1,
                    padding: spacing.md,
                    borderRadius: 8,
                    backgroundColor: colors.primary,
                    alignItems: 'center',
                  }}
                >
                  <ThemedText variant="body" style={{ color: '#FFFFFF' }}>
                    {initialData ? 'Update' : 'Create'}
                  </ThemedText>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </ThemedView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};