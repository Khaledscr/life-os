export interface Habit {
  id: string;
  title: string;
  description: string;
  goalId: string | null;
  frequency: 'daily' | 'weekly' | 'custom';
  customFrequencyDays: number[];
  completions: string[];
  statType: 'strength' | 'endurance' | 'focus' | 'consistency' | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateHabitInput {
  title: string;
  description: string;
  goalId: string | null;
  frequency: 'daily' | 'weekly' | 'custom';
  customFrequencyDays: number[];
  statType: 'strength' | 'endurance' | 'focus' | 'consistency' | null;
}

export type UpdateHabitInput = Partial<CreateHabitInput>;

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];