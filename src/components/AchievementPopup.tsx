import React, { useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { Achievement } from '../store/useGamificationStore';

interface AchievementPopupProps {
  achievement: Achievement | null;
  onHide: () => void;
}

export const AchievementPopup: React.FC<AchievementPopupProps> = ({ achievement, onHide }) => {
  const { colors } = useTheme();
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.5)).current;
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (achievement) {
      if (timerRef.current) clearTimeout(timerRef.current);
      
      setVisible(true);
      opacity.setValue(0);
      scale.setValue(0.5);
      
      Animated.parallel([
        Animated.spring(opacity, { toValue: 1, useNativeDriver: false }),
        Animated.spring(scale, { toValue: 1, useNativeDriver: false }),
      ]).start();

      timerRef.current = setTimeout(() => {
        Animated.parallel([
          Animated.timing(opacity, { toValue: 0, duration: 400, useNativeDriver: false }),
          Animated.timing(scale, { toValue: 0.5, duration: 400, useNativeDriver: false }),
        ]).start(() => {
          setVisible(false);
          onHide();
        });
      }, 3000);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [achievement]);

  if (!visible || !achievement) return null;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.7)',
        opacity,
        zIndex: 10000,
      }}
    >
      <Animated.View
        style={{
          backgroundColor: colors.surface,
          paddingVertical: 40,
          paddingHorizontal: 30,
          borderRadius: 24,
          alignItems: 'center',
          transform: [{ scale }],
          marginHorizontal: 40,
          minWidth: 280,
          gap: 12,
        }}
      >
        {/* Icon */}
        <ThemedText style={{ fontSize: 72, lineHeight: 80 }}>
          {achievement.icon}
        </ThemedText>
        
        {/* Unlocked text */}
        <ThemedText 
          variant="h3" 
          style={{ 
            textAlign: 'center', 
            color: colors.success,
            fontWeight: '700',
            marginTop: 8,
          }}
        >
          Achievement Unlocked!
        </ThemedText>
        
        {/* Title */}
        <ThemedText 
          variant="h2" 
          style={{ 
            textAlign: 'center',
            fontWeight: '800',
            marginTop: 4,
          }}
        >
          {achievement.title}
        </ThemedText>
        
        {/* Description */}
        <ThemedText 
          variant="body" 
          color="textSecondary" 
          style={{ 
            textAlign: 'center',
            marginTop: 4,
            lineHeight: 22,
          }}
        >
          {achievement.description}
        </ThemedText>
      </Animated.View>
    </Animated.View>
  );
};