export interface Vision {
  id: string;
  title: string;
  description: string;
  category: 'personal' | 'professional' | 'health' | 'learning' | 'other';
  status: 'active' | 'achieved' | 'archived';
  targetDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export type CreateVisionInput = Omit<Vision, 'id' | 'status' | 'createdAt' | 'updatedAt'>;
export type UpdateVisionInput = Partial<Omit<Vision, 'id' | 'createdAt' | 'updatedAt'>>;

export const VISION_CATEGORIES = [
  { key: 'personal', label: 'Personal', icon: 'person' },
  { key: 'professional', label: 'Professional', icon: 'briefcase' },
  { key: 'health', label: 'Health', icon: 'fitness' },
  { key: 'learning', label: 'Learning', icon: 'school' },
  { key: 'other', label: 'Other', icon: 'ellipsis-horizontal' },
] as const;