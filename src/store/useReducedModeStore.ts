import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface ReducedModeState {
  enabled: boolean;
  toggleReducedMode: () => void;
  setReducedMode: (value: boolean) => void;
}

const storage = createJSONStorage(() => {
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

export const useReducedModeStore = create<ReducedModeState>()(
  persist(
    (set) => ({
      enabled: false,
      toggleReducedMode: () => set((state) => ({ enabled: !state.enabled })),
      setReducedMode: (value) => set({ enabled: value }),
    }),
    {
      name: 'reduced-mode-storage',
      storage: storage,
    }
  )
);