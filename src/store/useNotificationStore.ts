import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface NotificationSettings {
  enabled: boolean;
  morningReminder: string; // "HH:MM" format
  eveningReminder: string;
  habitReminders: boolean;
}

interface NotificationState {
  settings: NotificationSettings;
  scheduledIds: Record<string, string>; // habitId -> notificationId
  updateSettings: (settings: Partial<NotificationSettings>) => void;
  setScheduledId: (habitId: string, notificationId: string) => void;
  removeScheduledId: (habitId: string) => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      settings: {
        enabled: false,
        morningReminder: '08:00',
        eveningReminder: '20:00',
        habitReminders: true,
      },
      scheduledIds: {},

      updateSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        }));
      },

      setScheduledId: (habitId, notificationId) => {
        set((state) => ({
          scheduledIds: { ...state.scheduledIds, [habitId]: notificationId },
        }));
      },

      removeScheduledId: (habitId) => {
        set((state) => {
          const { [habitId]: _, ...rest } = state.scheduledIds;
          return { scheduledIds: rest };
        });
      },
    }),
    {
      name: 'notification-storage',
      storage: createJSONStorage(() => {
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
      }),
    }
  )
);