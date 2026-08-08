import React, { useEffect, useState } from 'react';
import { Animated, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { AppError, ErrorHandler } from '../utils/errorHandler';
import { Ionicons } from '@expo/vector-icons';

export const Toast: React.FC = () => {
  const { colors, spacing } = useTheme();
  const [error, setError] = useState<AppError | null>(null);
  const [visible, setVisible] = useState(false);
  const opacity = new Animated.Value(0);

  useEffect(() => {
    const unsubscribe = ErrorHandler.addListener((err) => {
      setError(err);
      setVisible(true);
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: false }),
        Animated.delay(4000),
        Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: false }),
      ]).start(() => setVisible(false));
    });

    return unsubscribe;
  }, []);

  if (!visible || !error) return null;

  const isWarning = error.recoverable;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: 60,
        left: spacing.lg,
        right: spacing.lg,
        opacity,
        zIndex: 9999,
      }}
    >
      <View
        style={{
          backgroundColor: isWarning ? colors.warning : colors.error,
          padding: spacing.md,
          borderRadius: 12,
          flexDirection: 'row',
          alignItems: 'center',
          elevation: 5,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 4,
        }}
      >
        <Ionicons
          name={isWarning ? 'warning' : 'alert-circle'}
          size={20}
          color="#FFFFFF"
          style={{ marginRight: spacing.sm }}
        />
        <ThemedText variant="body" style={{ color: '#FFFFFF', flex: 1 }} numberOfLines={2}>
          {error.userMessage}
        </ThemedText>
        <TouchableOpacity onPress={() => setVisible(false)}>
          <Ionicons name="close" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};