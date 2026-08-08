import React from 'react';
import { View } from 'react-native';
import { Card } from './Card';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon, color }) => {
  const { spacing } = useTheme();

  return (
    <Card style={{ flex: 1, alignItems: 'center', paddingVertical: 20 }}>
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: 16,
          backgroundColor: color + '15',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: spacing.sm,
        }}
      >
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <ThemedText variant="stat" style={{ color, marginBottom: 2 }}>
        {value}
      </ThemedText>
      <ThemedText variant="caption" style={{ color, opacity: 0.7, fontWeight: '600' }}>
        {subtitle}
      </ThemedText>
    </Card>
  );
};