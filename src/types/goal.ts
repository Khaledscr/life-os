export interface Goal {
  id: string;
  title: string;
  description: string;
  targetDate: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CreateGoalInput = Omit<Goal, 'id' | 'completed' | 'createdAt' | 'updatedAt'>;
export type UpdateGoalInput = Partial<Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>>;