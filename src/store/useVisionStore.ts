import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Vision, CreateVisionInput, UpdateVisionInput } from '../types/vision';

interface VisionState {
  visions: Vision[];
  addVision: (input: CreateVisionInput) => void;
  updateVision: (id: string, input: UpdateVisionInput) => void;
  deleteVision: (id: string) => void;
  updateStatus: (id: string, status: Vision['status']) => void;
  getVisionById: (id: string) => Vision | undefined;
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

export const useVisionStore = create<VisionState>()(
  persist(
    (set, get) => ({
      visions: [],

      addVision: (input) => {
        const newVision: Vision = {
          id: Date.now().toString(),
          ...input,
          status: 'active',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ visions: [...state.visions, newVision] }));
      },

      updateVision: (id, input) => {
        set((state) => ({
          visions: state.visions.map((vision) =>
            vision.id === id
              ? { ...vision, ...input, updatedAt: new Date().toISOString() }
              : vision
          ),
        }));
      },

      deleteVision: (id) => {
        set((state) => ({
          visions: state.visions.filter((vision) => vision.id !== id),
        }));
      },

      updateStatus: (id, status) => {
        set((state) => ({
          visions: state.visions.map((vision) =>
            vision.id === id
              ? { ...vision, status, updatedAt: new Date().toISOString() }
              : vision
          ),
        }));
      },

      getVisionById: (id) => {
        return get().visions.find((vision) => vision.id === id);
      },
    }),
    {
      name: 'vision-storage',
      storage: storage,
    }
  )
);