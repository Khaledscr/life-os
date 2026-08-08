import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getStorageProvider } from '../storage/storageFactory';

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