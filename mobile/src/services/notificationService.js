import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import * as api from './api';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function getExpoProjectId() {
  return (
    Constants.expoConfig?.extra?.eas?.projectId
    || Constants.easConfig?.projectId
    || process.env.EXPO_PUBLIC_EAS_PROJECT_ID
    || undefined
  );
}

export async function registerForPushNotifications() {
  if (!Device.isDevice) {
    console.log('Push notifications require a physical device');
    return null;
  }

  const { status: existing } = await Notifications.getPermissionsAsync();
  let finalStatus = existing;

  if (existing !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    return null;
  }

  const projectId = getExpoProjectId();
  const tokenData = projectId
    ? await Notifications.getExpoPushTokenAsync({ projectId })
    : await Notifications.getExpoPushTokenAsync();
  const token = tokenData.data;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('practice', {
      name: 'Practice Reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
    await Notifications.setNotificationChannelAsync('streak', {
      name: 'Streak Alerts',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  try {
    await api.registerPushToken(token, Platform.OS);
  } catch (err) {
    console.warn('Push token registration failed:', err.message);
  }

  return token;
}

export async function scheduleDailyReminder(hour = 9, minute = 0) {
  await Notifications.cancelAllScheduledNotificationsAsync();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Pronunciation Master',
      body: '오늘 발음 연습 시간입니다!',
      data: { screen: 'home', type: 'daily_reminder' },
    },
    trigger: {
      hour,
      minute,
      repeats: true,
      channelId: Platform.OS === 'android' ? 'practice' : undefined,
    },
  });
}

export async function scheduleStreakReminder(hour = 20, minute = 0) {
  await Notifications.scheduleNotificationAsync({
    identifier: 'streak-reminder',
    content: {
      title: 'Pronunciation Master',
      body: '연속 학습 기록을 이어가세요! 🔥',
      data: { screen: 'home', type: 'streak_reminder' },
    },
    trigger: {
      hour,
      minute,
      repeats: true,
      channelId: Platform.OS === 'android' ? 'streak' : undefined,
    },
  });
}

export function addNotificationListeners({ onReceive, onResponse } = {}) {
  const receivedSub = Notifications.addNotificationReceivedListener((notification) => {
    onReceive?.(notification);
  });
  const responseSub = Notifications.addNotificationResponseReceivedListener((response) => {
    onResponse?.(response);
  });

  return () => {
    receivedSub.remove();
    responseSub.remove();
  };
}

export async function getNotificationSettings() {
  return api.getNotificationSettings();
}

export async function updateNotificationSettings(payload) {
  return api.updateNotificationSettings(payload);
}

export async function sendTestPush() {
  return api.sendTestPush();
}

export async function fetchStreak() {
  return api.getNotificationStreak();
}
