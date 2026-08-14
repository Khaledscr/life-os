export interface Goal {
  id: string;
  title: string;
  description: string;
  targetDate: string | null;
  completed: boolean;
  startValue: number;       // Starting point
  currentValue: number;     // Current progress
  targetValue: number;      // Target value
  unit: string;             // Unit
  trackProgress: boolean;   // Enable progress tracking
  createdAt: string;
  updatedAt: string;
}

export type CreateGoalInput = Omit<Goal, 'id' | 'completed' | 'createdAt' | 'updatedAt'>;
export type UpdateGoalInput = Partial<Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>>;