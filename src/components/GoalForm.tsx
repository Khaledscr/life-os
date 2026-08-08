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

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description || '');
      setTargetDate(initialData.targetDate || '');
    } else {
      setTitle('');
      setDescription('');
      setTargetDate('');
    }
  }, [initialData, visible]);

  const handleSubmit = () => {
    if (!title.trim()) return;

    if (initialData) {
      onSubmit({
        title: title.trim(),
        description: description.trim(),
        targetDate: targetDate || null,
      });
    } else {
      onSubmit({
        title: title.trim(),
        description: description.trim(),
        targetDate: targetDate || null,
      });
    }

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