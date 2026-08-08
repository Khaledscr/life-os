import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface AIState {
  lastAnalysis: string | null;
  lastAnalysisDate: string | null;
  setAnalysis: (analysis: string) => void;
  clearAnalysis: () => void;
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

export const useAIStore = create<AIState>()(
  persist(
    (set) => ({
      lastAnalysis: null,
      lastAnalysisDate: null,
      
      setAnalysis: (analysis) => set({ 
        lastAnalysis: analysis, 
        lastAnalysisDate: new Date().toISOString() 
      }),
      
      clearAnalysis: () => set({ 
        lastAnalysis: null, 
        lastAnalysisDate: null 
      }),
    }),
    {
      name: 'ai-storage',
      storage: storage,
    }
  )
);