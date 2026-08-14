import React, { useEffect, useRef, useState } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import { ThemedText } from './ThemedText';
import { Achievement } from '../store/useGamificationStore';
import { Dimensions } from 'react-native';

interface AchievementPopupProps {
  achievement: Achievement | null;
  onHide: () => void;
}

export const AchievementPopup: React.FC<AchievementPopupProps> = ({ achievement, onHide }) => {
  const { width } = Dimensions.get('window');
  const isSmall = width < 380;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.3)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (achievement) {
      if (timerRef.current) clearTimeout(timerRef.current);
      
      setVisible(true);
      opacity.setValue(0);
      scale.setValue(0.3);
      glowOpacity.setValue(0);

      // Dramatic entrance
      Animated.sequence([
        Animated.timing(glowOpacity, { toValue: 1, duration: 200, useNativeDriver: false }),
        Animated.parallel([
          Animated.spring(opacity, { toValue: 1, friction: 6, tension: 40, useNativeDriver: false }),
          Animated.spring(scale, { toValue: 1, friction: 6, tension: 40, useNativeDriver: false }),
        ]),
      ]).start();

      timerRef.current = setTimeout(() => {
        Animated.parallel([
          Animated.timing(opacity, { toValue: 0, duration: 500, useNativeDriver: false }),
          Animated.timing(scale, { toValue: 0.5, duration: 500, useNativeDriver: false }),
          Animated.timing(glowOpacity, { toValue: 0, duration: 500, useNativeDriver: false }),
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
    <Animated.View style={[styles.container, { opacity }]}>
      {/* Glow effect */}
      <Animated.View style={[styles.glow, { opacity: glowOpacity }]} />
      
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
        {/* System header */}
        <View style={styles.header}>
          <View style={styles.headerLine} />
          <ThemedText style={styles.systemText}>SYSTEM</ThemedText>
          <View style={styles.headerLine} />
        </View>

        {/* Icon */}
        <View style={[styles.iconContainer, { width: isSmall ? 64 : 80, height: isSmall ? 64 : 80 }]}>
          <ThemedText style={[styles.icon, { fontSize: isSmall ? 32 : 40 }]}>{achievement.icon}</ThemedText>
        </View>

        {/* Title */}
        <ThemedText style={styles.unlockTitle}>
          ACHIEVEMENT UNLOCKED
        </ThemedText>

        {/* Achievement name */}
        <ThemedText style={[styles.achievementName, { fontSize: isSmall ? 16 : 20 }]}>
          {achievement.title}
        </ThemedText>

        {/* Description */}
        <ThemedText style={[styles.description, { fontSize: isSmall ? 11 : 13 }]}>
          {achievement.description}
        </ThemedText>

        {/* Bottom glow line */}
        <View style={styles.bottomGlow} />
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.85)',
    zIndex: 10000,
  },
  glow: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#7C3AED',
    opacity: 0.15,
    transform: [{ scale: 1.5 }],
  },
  card: {
    backgroundColor: '#12122A',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginHorizontal: 20,
    width: '85%',
    maxWidth: 320,
    borderWidth: 1,
    borderColor: '#7C3AED50',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  headerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#7C3AED50',
  },
  systemText: {
    color: '#7C3AED',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 4,
    marginHorizontal: 12,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#7C3AED15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#7C3AED30',
  },
  icon: {
    
  },
  unlockTitle: {
    color: '#A78BFA',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 8,
  },
  achievementName: {
    color: '#E2E8F0',
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 6,
  },
  description: {
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 18,
  },
  bottomGlow: {
    width: '80%',
    height: 2,
    backgroundColor: '#7C3AED',
    marginTop: 20,
    opacity: 0.5,
    borderRadius: 1,
  },
});
