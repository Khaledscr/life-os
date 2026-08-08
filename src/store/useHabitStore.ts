import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Habit, CreateHabitInput, UpdateHabitInput } from '../types/habit';

interface HabitState {
  habits: Habit[];
  addHabit: (input: CreateHabitInput) => void;
  updateHabit: (id: string, input: UpdateHabitInput) => void;
  deleteHabit: (id: string) => void;
  toggleCompletion: (habitId: string, date: string) => void;
  isCompletedOnDate: (habitId: string, date: string) => boolean;
  getStreak: (habitId: string) => number;
  getHabitsByGoal: (goalId: string) => Habit[];
}

// Move storage creation outside the store
const storage = createJSONStorage(() => {
  // Use a simple in-memory fallback for web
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

export const useHabitStore = create<HabitState>()(
  persist(
    (set, get) => ({
      habits: [],

      addHabit: (input) => {
        const newHabit: Habit = {
          id: Date.now().toString(),
          title: input.title,
          description: input.description || '',
          goalId: input.goalId,
          frequency: input.frequency,
          customFrequencyDays: input.customFrequencyDays || [],
          completions: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ habits: [...state.habits, newHabit] }));
      },

      updateHabit: (id, input) => {
        set((state) => ({
          habits: state.habits.map((habit) =>
            habit.id === id
              ? { ...habit, ...input, updatedAt: new Date().toISOString() }
              : habit
          ),
        }));
      },

      deleteHabit: (id) => {
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== id),
        }));
      },

      toggleCompletion: (habitId, date) => {
      set((state) => ({
        habits: state.habits.map((habit) => {
          if (habit.id !== habitId) return habit;
          
          // Check if already completed
          const isCompleted = habit.completions.includes(date);
          
          // Prevent duplicate completion
          if (isCompleted) {
            const completions = habit.completions.filter((d) => d !== date);
            return { ...habit, completions, updatedAt: new Date().toISOString() };
          }
          
          // Prevent future dates
          const today = new Date().toISOString().split('T')[0];
          if (date > today) {
            return habit; // Don't allow future completions
          }
          
          return {
            ...habit,
            completions: [...habit.completions, date],
            updatedAt: new Date().toISOString(),
          };
        }),
      }));
    },

      isCompletedOnDate: (habitId, date) => {
        const habit = get().habits.find((h) => h.id === habitId);
        return habit ? habit.completions.includes(date) : false;
      },

      getStreak: (habitId) => {
        const habit = get().habits.find((h) => h.id === habitId);
        if (!habit || habit.completions.length === 0) return 0;
        
        const sortedDates = [...habit.completions]
          .map(d => new Date(d))
          .sort((a, b) => b.getTime() - a.getTime());

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const mostRecent = new Date(sortedDates[0]);
        mostRecent.setHours(0, 0, 0, 0);
        
        const diffDays = Math.floor((today.getTime() - mostRecent.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays > 1) return 0;

        let streak = 1;
        for (let i = 1; i < sortedDates.length; i++) {
          const current = new Date(sortedDates[i - 1]);
          const previous = new Date(sortedDates[i]);
          current.setHours(0, 0, 0, 0);
          previous.setHours(0, 0, 0, 0);
          
          const dayDiff = Math.floor((current.getTime() - previous.getTime()) / (1000 * 60 * 60 * 24));
          
          if (dayDiff === 1) {
            streak++;
          } else {
            break;
          }
        }
        return streak;
      },

      getHabitsByGoal: (goalId) => {
        return get().habits.filter((h) => h.goalId === goalId);
      },
    }),
    {
      name: 'habits-storage',
      storage: storage,
    }
  )
);