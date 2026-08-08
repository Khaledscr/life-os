export interface Habit {
  id: string;
  title: string;
  description: string;
  goalId: string | null; // Linked goal
  frequency: 'daily' | 'weekly' | 'custom';
  customFrequencyDays: number[]; // Days of week (0-6, Sunday-Saturday)
  completions: string[]; // Array of ISO date strings
  createdAt: string;
  updatedAt: string;
}

export interface CreateHabitInput {
  title: string;
  description: string;
  goalId: string | null;
  frequency: 'daily' | 'weekly' | 'custom';
  customFrequencyDays: number[];
}

export type UpdateHabitInput = Partial<CreateHabitInput>;

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];