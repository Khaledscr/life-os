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
import { Goal, CreateGoalInput, UpdateGoalInput } from '../types/goal';
import { DatePicker } from './DatePicker';
import { Ionicons } from '@expo/vector-icons';

interface GoalFormProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (input: CreateGoalInput | UpdateGoalInput) => void;
  initialData?: Goal;
}

export const GoalForm: React.FC<GoalFormProps> = ({
  visible,
  onClose,
  onSubmit,
  initialData,
}) => {
  const { colors, spacing } = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [trackProgress, setTrackProgress] = useState(false);
  const [currentValue, setCurrentValue] = useState('0');
  const [targetValue, setTargetValue] = useState('100');
  const [unit, setUnit] = useState('');
  const [startValue, setStartValue] = useState('50');

  useEffect(() => {
    if (visible) {
      if (initialData) {
        setTitle(initialData.title);
        setDescription(initialData.description || '');
        setTargetDate(initialData.targetDate || '');
        setTrackProgress(initialData.trackProgress || false);
        setCurrentValue(String(initialData.currentValue || 0));
        setTargetValue(String(initialData.targetValue || 100));
        setUnit(initialData.unit || '');
      } else {
        setTitle('');
        setDescription('');
        setTargetDate('');
        setTrackProgress(false);
        setCurrentValue('0');
        setTargetValue('100');
        setUnit('');
      }
    }
  }, [visible, initialData]);

  const handleSubmit = () => {
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      targetDate: targetDate || null,
      trackProgress,
      startValue: trackProgress ? Number(startValue) || 0 : 0,
      currentValue: trackProgress ? Number(currentValue) || 0 : 0,
      targetValue: trackProgress ? Number(targetValue) || 100 : 100,
      unit: trackProgress ? unit.trim() : '',
    });

    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}
        >
          <ThemedView
            variant="surface"
            style={{
              margin: spacing.lg,
              borderRadius: 16,
              padding: spacing.lg,
              maxHeight: '80%',
            }}
          >
            <ScrollView>
              <ThemedText variant="h2" style={{ marginBottom: spacing.lg }}>
                {initialData ? 'Edit Goal' : 'New Goal'}
              </ThemedText>

              <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>
                Title *
              </ThemedText>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="Enter goal title"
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

              <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>
                Description
              </ThemedText>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Enter description"
                placeholderTextColor={colors.textSecondary}
                multiline
                numberOfLines={4}
                style={{
                  backgroundColor: colors.background,
                  color: colors.text,
                  padding: spacing.md,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: colors.border,
                  marginBottom: spacing.md,
                  fontSize: 16,
                  minHeight: 100,
                  textAlignVertical: 'top',
                }}
              />

              <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>Target Date</ThemedText>
              <TouchableOpacity
                onPress={() => setShowDatePicker(true)}
                style={{
                  backgroundColor: colors.background,
                  padding: spacing.md,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: colors.border,
                  marginBottom: spacing.md,
                }}
              >
                <ThemedText variant="body" color={targetDate ? 'text' : 'textSecondary'}>
                  {targetDate || 'Select date'}
                </ThemedText>
              </TouchableOpacity>
              
              {/*Track Progress Toggle*/}
              <TouchableOpacity
                onPress={() => setTrackProgress(!trackProgress)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: spacing.sm,
                  marginBottom: spacing.md,
                }}
              >
                <View style={{
                  width: 22, height: 22, borderRadius: 4, borderWidth: 2,
                  borderColor: trackProgress ? colors.primary : colors.border,
                  backgroundColor: trackProgress ? colors.primary : 'transparent',
                  marginRight: spacing.sm,
                  justifyContent: 'center', alignItems: 'center',
                }}>
                  {trackProgress && <Ionicons name="checkmark" size={16} color="#FFF" />}
                </View>
                <ThemedText variant="body">Track progress (e.g., weight, savings)</ThemedText>
              </TouchableOpacity>

              {/* Progress Fields */}
              {trackProgress && (
                <View style={{ flexDirection: 'row', gap: 4, marginBottom: spacing.md }}>
                  <View style={{ flex: 1 }}>
                    <ThemedText variant="label">Start</ThemedText>
                    <TextInput
                      value={startValue}
                      onChangeText={setStartValue}
                      placeholder="50"
                      keyboardType="numeric"
                      placeholderTextColor={colors.textSecondary}
                      style={{
                        backgroundColor: colors.background, color: colors.text,
                        padding: spacing.xs, borderRadius: 8, borderWidth: 1,
                        borderColor: colors.border, fontSize: 14, textAlign: 'center',
                      }}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <ThemedText variant="label">Current</ThemedText>
                    <TextInput
                      value={currentValue}
                      onChangeText={setCurrentValue}
                      placeholder="50"
                      keyboardType="numeric"
                      placeholderTextColor={colors.textSecondary}
                      style={{
                        backgroundColor: colors.background, color: colors.text,
                        padding: spacing.xs, borderRadius: 8, borderWidth: 1,
                        borderColor: colors.border, fontSize: 14, textAlign: 'center',
                      }}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <ThemedText variant="label">Target</ThemedText>
                    <TextInput
                      value={targetValue}
                      onChangeText={setTargetValue}
                      placeholder="65"
                      keyboardType="numeric"
                      placeholderTextColor={colors.textSecondary}
                      style={{
                        backgroundColor: colors.background, color: colors.text,
                        padding: spacing.xs, borderRadius: 8, borderWidth: 1,
                        borderColor: colors.border, fontSize: 14, textAlign: 'center',
                      }}
                    />
                  </View>
                  <View style={{ width: 55 }}>
                    <ThemedText variant="label">Unit</ThemedText>
                    <TextInput
                      value={unit}
                      onChangeText={setUnit}
                      placeholder="kg"
                      placeholderTextColor={colors.textSecondary}
                      style={{
                        backgroundColor: colors.background, color: colors.text,
                        padding: spacing.xs, borderRadius: 8, borderWidth: 1,
                        borderColor: colors.border, fontSize: 14, textAlign: 'center',
                      }}
                    />
                  </View>
                </View>
              )}

              <View style={{ flexDirection: 'row', gap: spacing.sm }}>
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
      <DatePicker
        visible={showDatePicker}
        value={targetDate}
        onConfirm={(date) => { setTargetDate(date); setShowDatePicker(false); }}
        onCancel={() => setShowDatePicker(false)}
      />
    </Modal>
  );
};