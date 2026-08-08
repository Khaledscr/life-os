import React from 'react';
import { Text, TextProps } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { isRTL, getTextAlign } from '../i18n/rtl';

interface ThemedTextProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label' | 'stat';
  color?: 'primary' | 'secondary' | 'text' | 'textSecondary' | 'textTertiary';
}

export const ThemedText: React.FC<ThemedTextProps> = ({ 
  variant = 'body',
  color = 'text',
  style,
  ...props 
}) => {
  const { colors, typography } = useTheme();
  
  const colorMap = {
    primary: colors.primary,
    secondary: colors.secondary,
    text: colors.text,
    textSecondary: colors.textSecondary,
    textTertiary: colors.textTertiary,
  };

  return (
    <Text
      style={[
        typography[variant],
        { 
          color: colorMap[color],
          textAlign: getTextAlign(),
        },
        style,
      ]}
      {...props}
    />
  );
};