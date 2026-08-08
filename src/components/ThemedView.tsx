import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface ThemedViewProps extends ViewProps {
  variant?: 'background' | 'surface';
}

export const ThemedView: React.FC<ThemedViewProps> = ({ 
  variant = 'background',
  style,
  ...props 
}) => {
  const { colors } = useTheme();
  
  return (
    <View
      style={[
        { 
          backgroundColor: variant === 'background' ? colors.background : colors.surface 
        },
        style,
      ]}
      {...props}
    />
  );
};