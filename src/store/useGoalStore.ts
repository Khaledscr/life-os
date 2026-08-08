import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getStorageProvider } from '../storage/storageFactory';
import { Goal, CreateGoalInput, UpdateGoalInput } from '../types/goal';

interface GoalState {
  goals: Goal[];
  addGoal: (input: CreateGoalInput) => void;
  updateGoal: (id: string, input: UpdateGoalInput) => void;
  deleteGoal: (id: string) => void;
  toggleComplete: (id: string) => void;
  getGoalById: (id: string) => Goal | undefined;
}

export const useGoalStore = create<GoalState>()(
  persist(
    (set, get) => ({
      goals: [],
      
      addGoal: (input) => {
        const newGoal: Goal = {
          id: Date.now().toString(),
          ...input,
          completed: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ goals: [...state.goals, newGoal] }));
      },

      updateGoal: (id, input) => {
        set((state) => ({
          goals: state.goals.map((goal) =>
            goal.id === id
              ? { ...goal, ...input, updatedAt: new Date().toISOString() }
              : goal
          ),
        }));
      },

      deleteGoal: (id) => {
        set((state) => ({
          goals: state.goals.filter((goal) => goal.id !== id),
        }));
      },

      toggleComplete: (id) => {
        set((state) => ({
          goals: state.goals.map((goal) =>
            goal.id === id
              ? { ...goal, completed: !goal.completed, updatedAt: new Date().toISOString() }
              : goal
          ),
        }));
      },

      getGoalById: (id) => {
        return get().goals.find((goal) => goal.id === id);
      },
    }),
    {
      name: 'goals-storage',
      storage: createJSONStorage(() => ({
        getItem: async (name: string) => {
          const storage = getStorageProvider();
          return await storage.getItem(name);
        },
        setItem: async (name: string, value: any) => {
          const storage = getStorageProvider();
          await storage.setItem(name, value);
        },
        removeItem: async (name: string) => {
          const storage = getStorageProvider();
          await storage.removeItem(name);
        },
      })),
    }
  )
);