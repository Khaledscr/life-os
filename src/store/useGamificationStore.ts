import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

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
}

const XP_PER_LEVEL = 100;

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

const storage = createJSONStorage(() => {
  if (typeof window !== 'undefined') {
    return {
      getItem: async (name: string) => {
        const value = localStorage.getItem(name);
        return value ? JSON.parse(value) : null;
      },
      setItem: async (name: string, value: any) => {
        localStorage.setItem(name, JSON.stringify(value));
      },
      removeItem: async (name: string) => {
        localStorage.removeItem(name);
      },
    };
  }
  return {
    getItem: async () => null,
    setItem: async () => {},
    removeItem: async () => {},
  };
});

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

      addXP: (amount) => {
        set((state) => {
          const newXP = Math.max(0, state.xp + amount);
          const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1;
          return { xp: newXP, level: newLevel };
        });
      },

      checkAchievements: (stats) => {
      const { achievements, perfectDaysCount, lastPerfectDay, achievementQueue } = get();
      const newAchievements: Achievement[] = [];
      let newlyLostAchievement: Achievement | null = null;

      // Track perfect days
      const today = new Date().toISOString().split('T')[0];
      let newPerfectDaysCount = perfectDaysCount;
      
      // A perfect day = completed all habits AND has at least 2 habits
      const isTodayPerfect = stats.perfectDays >= 1 && stats.habitsCount >= 2;
      
      if (isTodayPerfect && lastPerfectDay !== today) {
        newPerfectDaysCount = perfectDaysCount + 1;
        set({ perfectDaysCount: newPerfectDaysCount, lastPerfectDay: today });
      }

      // Permanent achievements - never lost once unlocked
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
            // Unlock when at least 1 habit exists
            shouldBeUnlocked = stats.habitsCount >= 1;
            break;
            
          case 'first_completion':
            // Unlock when at least 1 completion exists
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
            // Unlock on first perfect day (2+ habits all completed)
            shouldBeUnlocked = newPerfectDaysCount >= 1;
            break;
            
          case 'perfect_week':
            // Unlock on 7 perfect days
            shouldBeUnlocked = newPerfectDaysCount >= 7;
            break;
            
          case 'five_goals':
            shouldBeUnlocked = stats.habitsCount >= 5;
            break;
        }

        // Just unlocked - add to new achievements list
        if (shouldBeUnlocked && !achievement.unlockedAt) {
          const unlockedAchievement = { ...achievement, unlockedAt: new Date().toISOString() };
          newAchievements.push(unlockedAchievement);
          return unlockedAchievement;
        }
        
        // Permanent achievements stay unlocked forever
        if (PERMANENT.includes(achievement.id) && achievement.unlockedAt) {
          return achievement;
        }

        return achievement;
      });

      // Update queue with new achievements
      const updatedQueue = [...achievementQueue, ...newAchievements];
      
      set({ 
        achievements: updatedAchievements,
        achievementQueue: updatedQueue,
      });

      // Show first achievement if nothing is currently showing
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
        const currentLevelXP = (level - 1) * XP_PER_LEVEL;
        const nextLevelXP = level * XP_PER_LEVEL;
        const progress = xp - currentLevelXP;
        const percent = Math.round((progress / XP_PER_LEVEL) * 100);
        return { current: progress, next: XP_PER_LEVEL, percent };
      },

      clearNewlyUnlocked: () => set({ newlyUnlocked: null }),
      clearNewlyLost: () => set({ newlyLost: null }),
    }),
    {
      name: 'gamification-storage',
      storage: storage,
    }
  )
);