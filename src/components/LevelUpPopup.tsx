import React, { useEffect, useRef, useState } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import { ThemedText } from './ThemedText';
import { useGamificationStore } from '../store/useGamificationStore';
import { usePlayerStore } from '../store/usePlayerStore';
import { Dimensions } from 'react-native';

export const LevelUpPopup: React.FC = () => {
  const { width } = Dimensions.get('window');
  const isSmall = width < 380;
  const { level, didLevelUp, clearLevelUp, levelsGained } = useGamificationStore();
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.3)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;
  const [visible, setVisible] = useState(false);
  const [showLevel, setShowLevel] = useState(level);

  useEffect(() => {
  if (didLevelUp) {
    setShowLevel(level);
    setVisible(true);
    
    // Give skill points for EACH level gained
    for (let i = 0; i < levelsGained; i++) {
      usePlayerStore.getState().addSkillPoint();
    }
    clearLevelUp();

    // Animation
    Animated.sequence([
      Animated.timing(glowOpacity, { toValue: 1, duration: 300, useNativeDriver: false }),
      Animated.parallel([
        Animated.spring(opacity, { toValue: 1, friction: 4, tension: 30, useNativeDriver: false }),
        Animated.spring(scale, { toValue: 1, friction: 4, tension: 30, useNativeDriver: false }),
      ]),
    ]).start();

    // Auto hide
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 500, useNativeDriver: false }),
        Animated.timing(scale, { toValue: 1.2, duration: 500, useNativeDriver: false }),
        Animated.timing(glowOpacity, { toValue: 0, duration: 500, useNativeDriver: false }),
      ]).start(() => {
        setVisible(false);
      });
    }, 3500);
  }
}, [didLevelUp]);

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { opacity }]}>
      <Animated.View style={[styles.glow, { opacity: glowOpacity }]} />
      
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
        {/* Top line */}
        <View style={styles.topLine} />

        {/* Level text */}
        <ThemedText style={[styles.levelLabel, { fontSize: isSmall ? 12 : 14 }]}>LEVEL UP!</ThemedText>
        
        {/* Big level number */}
        <View style={[styles.levelContainer, { width: isSmall ? 80 : 120, height: isSmall ? 80 : 120 }]}>
          <ThemedText style={[styles.levelNumber, { fontSize: isSmall ? 40 : 56 }]}>{showLevel}</ThemedText>
        </View>

        {/* Bottom glow line */}
        <View style={styles.bottomGlow} />
        
        {/* Stat increase text */}
        <ThemedText style={[styles.statText, { fontSize: isSmall ? 10 : 12 }]}>
          All stats increased!
        </ThemedText>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 10002,
  },
  glow: {
    position: 'absolute', width: 250, height: 250, borderRadius: 125,
    backgroundColor: '#7C3AED', opacity: 0.2, transform: [{ scale: 1.5 }],
  },
  card: {
    alignItems: 'center', paddingVertical: 30, paddingHorizontal: 40,
  },
  topLine: {
    width: 120, height: 3, backgroundColor: '#A78BFA', borderRadius: 2, marginBottom: 20,
  },
  levelLabel: {
    color: '#A78BFA', fontWeight: '800', letterSpacing: 6, marginBottom: 16,
  },
  levelContainer: {
    borderRadius: 50, backgroundColor: '#7C3AED20',
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 3, borderColor: '#A78BFA',
    marginBottom: 20,
  },
  levelNumber: {
    color: '#E2E8F0', fontWeight: '900',
  },
  bottomGlow: {
    width: 150, height: 2, backgroundColor: '#7C3AED', opacity: 0.6, borderRadius: 1, marginBottom: 16,
  },
  statText: {
    color: '#94A3B8', fontWeight: '600', letterSpacing: 2,
  },
});
