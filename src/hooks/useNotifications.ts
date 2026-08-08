import { useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';
import { Platform } from 'react-native';
import { 
  registerForPushNotificationsAsync, 
  scheduleHabitReminder, 
  cancelNotification 
} from '../utils/notifications';
import { useNotificationStore } from '../store/useNotificationStore';
import { useHabitStore } from '../store/useHabitStore';

export function useNotifications() {
  const router = useRouter();
  const responseListener = useRef<Notifications.Subscription | null>(null);
  const { settings, scheduledIds, setScheduledId, removeScheduledId } = useNotificationStore();
  const habits = useHabitStore((state) => state.habits);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    registerForPushNotificationsAsync().then(token => {
      if (token) {
        console.log('Notification token:', token);
      }
    });

    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      const data = response.notification.request.content.data;
      if (data?.screen && typeof data.screen === 'string') {
        router.push(data.screen as any);
      }
    });

    return () => {
      if (responseListener.current) {
        responseListener.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    if (!settings.enabled || !settings.habitReminders) return;

    const scheduleReminders = async () => {
      for (const habit of habits) {
        if (scheduledIds[habit.id]) continue;

        try {
          const [hours, minutes] = settings.morningReminder.split(':').map(Number);
          const notificationId = await scheduleHabitReminder(
            habit.title,
            hours,
            minutes
          );
          setScheduledId(habit.id, notificationId);
        } catch (error) {
          console.error('Failed to schedule reminder:', error);
        }
      }

      for (const habitId of Object.keys(scheduledIds)) {
        if (!habits.find(h => h.id === habitId)) {
          await cancelNotification(scheduledIds[habitId]);
          removeScheduledId(habitId);
        }
      }
    };

    scheduleReminders();
  }, [habits, settings.enabled, settings.habitReminders, settings.morningReminder]);
}