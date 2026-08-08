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
import { Vision, CreateVisionInput, VISION_CATEGORIES } from '../types/vision';
import { Ionicons } from '@expo/vector-icons';
import { DatePicker } from './DatePicker';

interface VisionFormProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (input: CreateVisionInput) => void;
  initialData?: Vision;
}

export const VisionForm: React.FC<VisionFormProps> = ({ visible, onClose, onSubmit, initialData }) => {
  const { colors, spacing } = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Vision['category']>('personal');
  const [targetDate, setTargetDate] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    if (visible) {
      if (initialData) {
        setTitle(initialData.title);
        setDescription(initialData.description || '');
        setCategory(initialData.category);
        setTargetDate(initialData.targetDate || '');
      } else {
        setTitle('');
        setDescription('');
        setCategory('personal');
        setTargetDate('');
      }
    }
  }, [visible]);

  const handleSubmit = () => {
    if (!title.trim()) return;
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      category,
      targetDate: targetDate || null,
    });
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={{ flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <ThemedView variant="surface" style={{ margin: spacing.lg, borderRadius: 16, padding: spacing.lg, maxHeight: '90%' }}>
            <ScrollView>
              <ThemedText variant="h2" style={{ marginBottom: spacing.lg }}>
                {initialData ? 'Edit Vision' : 'New Vision'}
              </ThemedText>

              <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>Title *</ThemedText>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="Enter your vision"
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
                placeholder="Describe your vision"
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

              <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>Category</ThemedText>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginBottom: spacing.md }}>
                {VISION_CATEGORIES.map((cat) => (
                  <TouchableOpacity
                    key={cat.key}
                    onPress={() => setCategory(cat.key)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingHorizontal: spacing.md,
                      paddingVertical: spacing.sm,
                      borderRadius: 20,
                      backgroundColor: category === cat.key ? colors.primary : colors.border,
                      gap: 4,
                    }}
                  >
                    <Ionicons
                      name={cat.icon as any}
                      size={16}
                      color={category === cat.key ? '#FFFFFF' : colors.text}
                    />
                    <ThemedText
                      variant="label"
                      style={{ color: category === cat.key ? '#FFFFFF' : colors.text }}
                    >
                      {cat.label}
                    </ThemedText>
                  </TouchableOpacity>
                ))}
              </View>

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
                  style={{ flex: 1, padding: spacing.md, borderRadius: 8, backgroundColor: colors.border, alignItems: 'center' }}
                >
                  <ThemedText variant="body">Cancel</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleSubmit}
                  style={{ flex: 1, padding: spacing.md, borderRadius: 8, backgroundColor: colors.primary, alignItems: 'center' }}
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