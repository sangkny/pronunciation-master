import { useEffect, useState, useCallback } from 'react';
import * as notificationService from '../services/notificationService';
import { useAppStore } from '../store/useAppStore';

export function usePushNotifications(navigationRef) {
  const token = useAppStore((s) => s.token);
  const [pushToken, setPushToken] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(false);

  const refreshSettings = useCallback(async () => {
    if (!token) return;
    try {
      const data = await notificationService.getNotificationSettings();
      setSettings(data);
    } catch {
      setSettings(null);
    }
  }, [token]);

  useEffect(() => {
    if (!token) {
      setPushToken(null);
      setSettings(null);
      return undefined;
    }

    let cancelled = false;

    (async () => {
      const expoToken = await notificationService.registerForPushNotifications();
      if (!cancelled) setPushToken(expoToken);
      await refreshSettings();
      await notificationService.scheduleDailyReminder(9, 0);
      await notificationService.scheduleStreakReminder(20, 0);
    })();

    const removeListeners = notificationService.addNotificationListeners({
      onResponse: (response) => {
        const screen = response.notification.request.content.data?.screen;
        if (screen && navigationRef?.current) {
          navigationRef.current.navigate(screen === 'home' ? 'Home' : 'Profile');
        }
      },
    });

    return () => {
      cancelled = true;
      removeListeners();
    };
  }, [token, refreshSettings, navigationRef]);

  const sendTest = useCallback(async () => {
    setLoading(true);
    try {
      const result = await notificationService.sendTestPush();
      await refreshSettings();
      return result;
    } finally {
      setLoading(false);
    }
  }, [refreshSettings]);

  const togglePush = useCallback(async (enabled) => {
    setLoading(true);
    try {
      const data = await notificationService.updateNotificationSettings({ pushEnabled: enabled });
      setSettings(data);
      return data;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    pushToken,
    settings,
    loading,
    refreshSettings,
    sendTest,
    togglePush,
    streak: settings?.streak,
  };
}
