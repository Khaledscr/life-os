import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'elevated' | 'outlined' | 'flat';
  padding?: number;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  variant = 'elevated', 
  padding = 16,
  style,
  ...props 
}) => {
  const { colors, isDark } = useTheme();

  const getCardStyle = () => {
    switch (variant) {
      case 'elevated':
        return {
          backgroundColor: colors.surface,
          borderRadius: 16,
          padding,
          shadowColor: isDark ? '#000' : '#6366F1',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: isDark ? 0.3 : 0.08,
          shadowRadius: 12,
          elevation: 3,
          borderWidth: 1,
          borderColor: colors.border + '80',
        };
      case 'outlined':
        return {
          backgroundColor: colors.surface,
          borderRadius: 16,
          padding,
          borderWidth: 1.5,
          borderColor: colors.border,
        };
      case 'flat':
        return {
          backgroundColor: colors.surface,
          borderRadius: 16,
          padding,
        };
    }
  };

  return (
    <View style={[getCardStyle(), style]} {...props}>
      {children}
    </View>
  );
};