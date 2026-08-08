import React, { useState } from 'react';
import { Modal, TouchableOpacity, View, ScrollView } from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';

interface DatePickerProps {
  visible: boolean;
  value: string;
  onConfirm: (date: string) => void;
  onCancel: () => void;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const DatePicker: React.FC<DatePickerProps> = ({ visible, value, onConfirm, onCancel }) => {
  const { colors, spacing } = useTheme();
  
  const today = new Date();
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());

  const years = Array.from({ length: 10 }, (_, i) => today.getFullYear() + i);
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const formatDate = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <ThemedView variant="surface" style={{ borderRadius: 16, padding: spacing.lg, width: '85%', maxHeight: '80%' }}>
          <ThemedText variant="h3" style={{ marginBottom: spacing.md, textAlign: 'center' }}>
            Select Date
          </ThemedText>

          {/* Year Picker */}
          <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>Year</ThemedText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.md }}>
            <View style={{ flexDirection: 'row', gap: spacing.xs }}>
              {years.map((year) => (
                <TouchableOpacity
                  key={year}
                  onPress={() => setSelectedYear(year)}
                  style={{
                    paddingHorizontal: spacing.md,
                    paddingVertical: spacing.sm,
                    borderRadius: 8,
                    backgroundColor: selectedYear === year ? colors.primary : colors.border,
                  }}
                >
                  <ThemedText style={{ color: selectedYear === year ? '#FFFFFF' : colors.text, fontWeight: '600' }}>
                    {year}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Month Picker */}
          <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>Month</ThemedText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginBottom: spacing.md }}>
            {MONTHS.map((month, index) => (
              <TouchableOpacity
                key={month}
                onPress={() => setSelectedMonth(index)}
                style={{
                  width: '23%',
                  paddingVertical: spacing.sm,
                  borderRadius: 8,
                  backgroundColor: selectedMonth === index ? colors.primary : colors.border,
                  alignItems: 'center',
                }}
              >
                <ThemedText style={{ color: selectedMonth === index ? '#FFFFFF' : colors.text, fontSize: 13, fontWeight: '600' }}>
                  {month}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>

          {/* Day Picker */}
          <ThemedText variant="label" style={{ marginBottom: spacing.xs }}>Day</ThemedText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginBottom: spacing.lg }}>
            {days.map((day) => (
              <TouchableOpacity
                key={day}
                onPress={() => setSelectedDay(day)}
                style={{
                  width: '13%',
                  paddingVertical: spacing.sm,
                  borderRadius: 8,
                  backgroundColor: selectedDay === day ? colors.primary : colors.border,
                  alignItems: 'center',
                }}
              >
                <ThemedText style={{ color: selectedDay === day ? '#FFFFFF' : colors.text, fontSize: 13, fontWeight: '600' }}>
                  {day}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>

          {/* Buttons */}
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <TouchableOpacity
              onPress={onCancel}
              style={{ flex: 1, padding: spacing.md, borderRadius: 8, backgroundColor: colors.border, alignItems: 'center' }}
            >
              <ThemedText variant="body">Cancel</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onConfirm(formatDate(selectedYear, selectedMonth, selectedDay))}
              style={{ flex: 1, padding: spacing.md, borderRadius: 8, backgroundColor: colors.primary, alignItems: 'center' }}
            >
              <ThemedText variant="body" style={{ color: '#FFFFFF' }}>OK</ThemedText>
            </TouchableOpacity>
          </View>
        </ThemedView>
      </View>
    </Modal>
  );
};