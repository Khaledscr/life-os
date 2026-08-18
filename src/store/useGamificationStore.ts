import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocalDate } from '../utils/date';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
}

interface GamificationState {
  xp: number;
  level: number;
  achievements: Achievement[];
  newlyUnlocked: Achievement | null;
  newlyLost: Achievement | null;
  achievementQueue: Achievement[];
  perfectDaysCount: number;
  lastPerfectDay: string | null;
  perfectDayStreak: number;
  lastActiveDate: string | null;
  didLevelUp: boolean;
  levelsGained: number;
  addXP: (amount: number) => void;
  checkAchievements: (stats: {
    totalCompletions: number;
    bestStreak: number;
    habitsCount: number;
    perfectDays: number;
  }) => void;
  getLevelProgress: () => { current: number; next: number; percent: number };
  clearNewlyUnlocked: () => void;
  clearNewlyLost: () => void;
  showNextAchievement: () => void;
  checkDailyPenalty: () => void;
  resetStreak: () => void;
  clearLevelUp: () => void;
}

const getXPForLevel = (level: number): number => {
  return Math.floor(100 * Math.pow(1.3, level - 1));
};

const ACHIEVEMENTS: Omit<Achievement, 'unlockedAt'>[] = [
  { id: 'first_habit', title: 'First Step', description: 'Create your first habit', icon: '🌱' },
  { id: 'first_completion', title: 'Getting Started', description: 'Complete a habit for the first time', icon: '✅' },
  { id: 'streak_3', title: 'Hot Streak', description: 'Reach a 3-day streak', icon: '🔥' },
  { id: 'streak_7', title: 'On Fire', description: 'Reach a 7-day streak', icon: '🔥🔥' },
  { id: 'streak_30', title: 'Unstoppable', description: 'Reach a 30-day streak', icon: '💎' },
  { id: 'ten_completions', title: 'Dedicated', description: 'Complete habits 10 times', icon: '⭐' },
  { id: 'fifty_completions', title: 'Committed', description: 'Complete habits 50 times', icon: '🌟' },
  { id: 'hundred_completions', title: 'Habit Master', description: 'Complete habits 100 times', icon: '👑' },
  { id: 'three_habits', title: 'Builder', description: 'Create 3 habits', icon: '🏗️' },
  { id: 'perfect_day', title: 'Perfect Day', description: 'Complete all habits in one day', icon: '🎯' },
  { id: 'perfect_week', title: 'Perfect Week', description: 'Have 7 perfect days', icon: '🏆' },
  { id: 'five_goals', title: 'Goal Setter', description: 'Create 5 goals', icon: '🎯' },
];

export const useGamificationStore = create<GamificationState>()(
  persist(
    (set, get) => ({
      xp: 0,
      level: 1,
      achievements: ACHIEVEMENTS.map(a => ({ ...a, unlockedAt: null })),
      newlyUnlocked: null,
      newlyLost: null,
      achievementQueue: [],
      perfectDaysCount: 0,
      lastPerfectDay: null,
      perfectDayStreak: 0,
      lastActiveDate: null,
      didLevelUp: false,
      levelsGained: 0,

      addXP: (amount) => {
        set((state) => {
          const oldLevel = state.level;
          const newXP = state.xp + amount;
          let newLevel = 1;
          let totalNeeded = 0;
          
          while (true) {
            const needed = getXPForLevel(newLevel);
            if (newXP >= totalNeeded + needed) {
              totalNeeded += needed;
              newLevel++;
            } else {
              break;
            }
          }
          
          if (newLevel < 1) newLevel = 1;
          if (newXP < 0) {
            return { xp: 0, level: 1, didLevelUp: false, levelsGained: 0 };
          }
          
          const levelsGained = newLevel - oldLevel;  // 👈 How many levels gained
          
          return { 
            xp: newXP, 
            level: newLevel,
            didLevelUp: levelsGained > 0,
            levelsGained: levelsGained,  // 👈 Pass to popup
          };
        });
      },

      checkAchievements: (stats) => {
        const { achievements, perfectDaysCount, lastPerfectDay, achievementQueue } = get();
        const newAchievements: Achievement[] = [];

        const today = getLocalDate();
        let newPerfectDaysCount = perfectDaysCount;
        
        const isTodayPerfect = stats.perfectDays >= 1 && stats.habitsCount >= 2;
        
        if (isTodayPerfect && lastPerfectDay !== today) {
          newPerfectDaysCount = perfectDaysCount + 1;
          set({ perfectDaysCount: newPerfectDaysCount, lastPerfectDay: today });
        }

        const PERMANENT = [
          'first_habit', 'first_completion', 'perfect_day',
          'streak_3', 'streak_7', 'streak_30',
          'ten_completions', 'fifty_completions', 'hundred_completions',
          'three_habits', 'perfect_week', 'five_goals'
        ];

        const updatedAchievements = achievements.map(achievement => {
          let shouldBeUnlocked = false;

          switch (achievement.id) {
            case 'first_habit':
              shouldBeUnlocked = stats.habitsCount >= 1;
              break;
            case 'first_completion':
              shouldBeUnlocked = stats.totalCompletions >= 1;
              break;
            case 'streak_3':
              shouldBeUnlocked = stats.bestStreak >= 3;
              break;
            case 'streak_7':
              shouldBeUnlocked = stats.bestStreak >= 7;
              break;
            case 'streak_30':
              shouldBeUnlocked = stats.bestStreak >= 30;
              break;
            case 'ten_completions':
              shouldBeUnlocked = stats.totalCompletions >= 10;
              break;
            case 'fifty_completions':
              shouldBeUnlocked = stats.totalCompletions >= 50;
              break;
            case 'hundred_completions':
              shouldBeUnlocked = stats.totalCompletions >= 100;
              break;
            case 'three_habits':
              shouldBeUnlocked = stats.habitsCount >= 3;
              break;
            case 'perfect_day':
              shouldBeUnlocked = newPerfectDaysCount >= 1;
              break;
            case 'perfect_week':
              shouldBeUnlocked = newPerfectDaysCount >= 7;
              break;
            case 'five_goals':
              shouldBeUnlocked = stats.habitsCount >= 5;
              break;
          }

          if (shouldBeUnlocked && !achievement.unlockedAt) {
            const unlockedAchievement = { ...achievement, unlockedAt: new Date().toISOString() };
            newAchievements.push(unlockedAchievement);
            return unlockedAchievement;
          }
          
          if (PERMANENT.includes(achievement.id) && achievement.unlockedAt) {
            return achievement;
          }

          return achievement;
        });

        const updatedQueue = [...achievementQueue, ...newAchievements];
        
        set({ 
          achievements: updatedAchievements,
          achievementQueue: updatedQueue,
        });

        const currentState = get();
        if (!currentState.newlyUnlocked && updatedQueue.length > 0) {
          const [first, ...rest] = updatedQueue;
          set({
            newlyUnlocked: first,
            achievementQueue: rest,
          });
        }
      },

      showNextAchievement: () => {
        const { achievementQueue } = get();
        if (achievementQueue.length > 0) {
          const [first, ...rest] = achievementQueue;
          set({
            newlyUnlocked: first,
            achievementQueue: rest,
          });
        } else {
          set({ newlyUnlocked: null });
        }
      },

      getLevelProgress: () => {
        const { xp, level } = get();
        
        // Total XP needed to reach current level
        let xpForPreviousLevels = 0;
        for (let i = 1; i < level; i++) {
          xpForPreviousLevels += getXPForLevel(i);
        }
        
        const currentLevelXP = xp - xpForPreviousLevels;
        const needed = getXPForLevel(level);
        const percent = Math.round((currentLevelXP / needed) * 100);
        
        return { current: currentLevelXP, next: needed, percent };
      },

      clearNewlyUnlocked: () => set({ newlyUnlocked: null }),
      clearNewlyLost: () => set({ newlyLost: null }),
      clearLevelUp: () => set({ didLevelUp: false }),

      checkDailyPenalty: () => {
        const today = new Date().toISOString().split('T')[0];
        const { lastActiveDate, perfectDayStreak } = get();
        
        if (lastActiveDate === today) return;
        
        if (lastActiveDate) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = getLocalDate(yesterday);
          
          if (lastActiveDate !== yesterdayStr && lastActiveDate !== today) {
            set({ perfectDayStreak: 0 });
          }
        }
        
        set({ lastActiveDate: today });
      },

      resetStreak: () => set({ perfectDayStreak: 0 }),
    }),
    {
      name: 'gamification-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);