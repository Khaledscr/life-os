import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getStorageProvider } from '../storage/storageFactory';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AppState {
  isOnboarded: boolean;
  setOnboarded: (value: boolean) => void;
  language: string;
  setLanguage: (lang: string) => void;
  lastSyncTimestamp: number | null;
  setLastSyncTimestamp: (timestamp: number) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isOnboarded: false,
      setOnboarded: (value) => set({ isOnboarded: value }),
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      lastSyncTimestamp: null,
      setLastSyncTimestamp: (timestamp) => set({ lastSyncTimestamp: timestamp }),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);