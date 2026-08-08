import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
interface HeaderProps {
  title: string;
  onAdd?: () => void;
  showAdd?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ title, onAdd, showAdd = true }) => {
  const { colors, spacing } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.lg,
        paddingTop: spacing.sm,
      }}
    >
      <ThemedText variant="h1">{title}</ThemedText>
      {showAdd && onAdd && (
        <TouchableOpacity
          onPress={onAdd}
          style={{
            backgroundColor: colors.primary,
            width: 48,
            height: 48,
            borderRadius: 24,
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 4,
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 4,
          }}
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
};