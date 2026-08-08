import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';

interface XPToastProps {
  xp: number;
  visible: boolean;
  onHide: () => void;
}

export const XPToast: React.FC<XPToastProps> = ({ xp, visible, onHide }) => {
  const { colors } = useTheme();
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    if (visible) {
      // Reset values
      opacity.setValue(0);
      translateY.setValue(20);
      
      // Show animation
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: false }),
        Animated.timing(translateY, { toValue: 0, duration: 300, useNativeDriver: false }),
      ]).start();

      // Auto-hide after 2.5 seconds
      const timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: false }),
          Animated.timing(translateY, { toValue: -20, duration: 300, useNativeDriver: false }),
        ]).start(() => {
          onHide();
        });
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!visible) return null;

  const isNegative = xp < 0;

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 100,
        alignSelf: 'center',
        opacity,
        transform: [{ translateY }],
        backgroundColor: isNegative ? colors.error : colors.success,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        elevation: 5,
        zIndex: 9999,
      }}
    >
      <ThemedText style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 16 }}>
        {isNegative ? `${xp}` : `+${xp}`} XP ⚡
      </ThemedText>
    </Animated.View>
  );
};