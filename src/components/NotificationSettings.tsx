import React, { useState } from 'react';
import { View, Switch, TouchableOpacity, Modal, TextInput } from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { useNotificationStore } from '../store/useNotificationStore';
import { Ionicons } from '@expo/vector-icons';

export const NotificationSettings: React.FC = () => {
  const { colors, spacing } = useTheme();
  const { settings, updateSettings } = useNotificationStore();
  const [showTimePicker, setShowTimePicker] = useState<'morning' | 'evening' | null>(null);
  const [tempTime, setTempTime] = useState('');

  const handleTimeSave = () => {
    if (showTimePicker === 'morning') {
      updateSettings({ morningReminder: tempTime });
    } else if (showTimePicker === 'evening') {
      updateSettings({ eveningReminder: tempTime });
    }
    setShowTimePicker(null);
  };

  const openTimePicker = (type: 'morning' | 'evening') => {
    setTempTime(type === 'morning' ? settings.morningReminder : settings.eveningReminder);
    setShowTimePicker(type);
  };

  return (
    <ThemedView variant="surface" style={{ padding: spacing.md, borderRadius: 16, marginBottom: spacing.lg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: colors.warning + '20',
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: spacing.md,
          }}
        >
          <Ionicons name="notifications" size={22} color={colors.warning} />
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText variant="body" style={{ fontWeight: '600' }}>
            Notifications
          </ThemedText>
          <ThemedText variant="caption" color="textSecondary">
            Habit reminders and daily reviews
          </ThemedText>
        </View>
        <Switch
          value={settings.enabled}
          onValueChange={(value) => updateSettings({ enabled: value })}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={colors.background}
        />
      </View>

      {settings.enabled && (
        <>
          <View style={{ height: 1, backgroundColor: colors.border, marginVertical: spacing.sm }} />

          {/* Habit Reminders Toggle */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm }}>
            <ThemedText variant="body">Habit Reminders</ThemedText>
            <Switch
              value={settings.habitReminders}
              onValueChange={(value) => updateSettings({ habitReminders: value })}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.background}
            />
          </View>

          {/* Morning Reminder */}
          <TouchableOpacity
            onPress={() => openTimePicker('morning')}
            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm }}
          >
            <ThemedText variant="body">Morning Reminder</ThemedText>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <ThemedText variant="body" style={{ color: colors.primary, fontWeight: '600', marginRight: spacing.xs }}>
                {settings.morningReminder}
              </ThemedText>
              <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
            </View>
          </TouchableOpacity>

          {/* Evening Reminder */}
          <TouchableOpacity
            onPress={() => openTimePicker('evening')}
            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <ThemedText variant="body">Evening Review</ThemedText>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <ThemedText variant="body" style={{ color: colors.primary, fontWeight: '600', marginRight: spacing.xs }}>
                {settings.eveningReminder}
              </ThemedText>
              <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
            </View>
          </TouchableOpacity>
        </>
      )}

      {/* Time Picker Modal */}
      <Modal visible={showTimePicker !== null} transparent animationType="fade">
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <ThemedView variant="surface" style={{ padding: spacing.lg, borderRadius: 16, width: '80%' }}>
            <ThemedText variant="h3" style={{ marginBottom: spacing.md }}>
              Set {showTimePicker === 'morning' ? 'Morning' : 'Evening'} Time
            </ThemedText>
            <TextInput
              value={tempTime}
              onChangeText={setTempTime}
              placeholder="HH:MM"
              placeholderTextColor={colors.textSecondary}
              style={{
                backgroundColor: colors.background,
                color: colors.text,
                padding: spacing.md,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: colors.border,
                marginBottom: spacing.md,
                fontSize: 24,
                textAlign: 'center',
              }}
            />
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <TouchableOpacity
                onPress={() => setShowTimePicker(null)}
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
                onPress={handleTimeSave}
                style={{
                  flex: 1,
                  padding: spacing.md,
                  borderRadius: 8,
                  backgroundColor: colors.primary,
                  alignItems: 'center',
                }}
              >
                <ThemedText variant="body" style={{ color: '#FFFFFF' }}>Save</ThemedText>
              </TouchableOpacity>
            </View>
          </ThemedView>
        </View>
      </Modal>
    </ThemedView>
  );
};