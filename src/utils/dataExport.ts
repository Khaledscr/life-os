import { useVisionStore } from '../store/useVisionStore';
import { useGoalStore } from '../store/useGoalStore';
import { useHabitStore } from '../store/useHabitStore';

export interface AppData {
  version: string;
  exportDate: string;
  visions: any[];
  goals: any[];
  habits: any[];
  settings: any;
}

export function exportAllData(): string {
  const visions = useVisionStore.getState().visions;
  const goals = useGoalStore.getState().goals;
  const habits = useHabitStore.getState().habits;

  const data: AppData = {
    version: '1.0.0',
    exportDate: new Date().toISOString(),
    visions,
    goals,
    habits,
    settings: {},
  };

  return JSON.stringify(data, null, 2);
}

export function downloadData(data: string, filename: string) {
  if (typeof window === 'undefined') return;

  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function validateImportData(data: any): data is AppData {
  return (
    data &&
    typeof data === 'object' &&
    Array.isArray(data.visions) &&
    Array.isArray(data.goals) &&
    Array.isArray(data.habits) &&
    typeof data.version === 'string'
  );
}

export function importAllData(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString);
    
    if (!validateImportData(data)) {
      throw new Error('Invalid data format');
    }

    // Confirm before importing
    if (typeof window !== 'undefined') {
      const confirmed = window.confirm(
        'This will replace all your current data. Are you sure?'
      );
      if (!confirmed) return false;
    }

    // Import data to stores
    const visionStore = useVisionStore.getState();
    const goalStore = useGoalStore.getState();
    const habitStore = useHabitStore.getState();

    // Clear existing data
    useVisionStore.setState({ visions: data.visions });
    useGoalStore.setState({ goals: data.goals });
    useHabitStore.setState({ habits: data.habits });

    return true;
  } catch (error) {
    console.error('Import failed:', error);
    throw new Error('Failed to import data. The file may be corrupted.');
  }
}