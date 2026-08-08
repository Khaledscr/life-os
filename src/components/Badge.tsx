import React from 'react';
import { View } from 'react-native';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';

interface BadgeProps {
  text: string;
  color?: string;
  icon?: string;
}

export const Badge: React.FC<BadgeProps> = ({ text, color, icon }) => {
  const { colors } = useTheme();

  return (
    <View
      style={{
        backgroundColor: (color || colors.primary) + '15',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
      }}
    >
      {icon && <ThemedText style={{ fontSize: 12 }}>{icon}</ThemedText>}
      <ThemedText
        variant="label"
        style={{ color: color || colors.primary, fontSize: 10 }}
      >
        {text}
      </ThemedText>
    </View>
  );
};