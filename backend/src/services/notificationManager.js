import { dbManager } from './dbManager.js';
import { buildPushMessage, sendExpoPush } from './expoPushService.js';

class NotificationManager {
  async registerPushToken(userId, expoPushToken, platform) {
    if (!expoPushToken) {
      throw new Error('expoPushToken is required');
    }
    return dbManager.savePushToken(userId, expoPushToken, platform);
  }

  async getSettings(userId) {
    const tokens = await dbManager.getPushTokens(userId);
    const streak = await dbManager.getPracticeStreak(userId);
    return {
      pushEnabled: tokens.length > 0,
      tokenCount: tokens.length,
      platforms: [...new Set(tokens.map((t) => t.platform))],
      streak,
    };
  }

  async updateSettings(userId, { pushEnabled, dailyReminderHour, dailyReminderMinute }) {
    if (pushEnabled !== undefined) {
      await dbManager.setPushEnabled(userId, pushEnabled !== false);
    }
    if (dailyReminderHour !== undefined || dailyReminderMinute !== undefined) {
      await dbManager.saveNotificationPrefs(userId, {
        dailyReminderHour,
        dailyReminderMinute,
      });
    }
    return this.getSettings(userId);
  }

  async sendToUser(userId, { title, body, data = {} }) {
    const tokens = await dbManager.getPushTokens(userId);
    if (tokens.length === 0) {
      return { success: false, reason: 'no_tokens', sent: 0 };
    }

    const messages = tokens.map((t) =>
      buildPushMessage(t.expo_push_token, { title, body, data })
    );
    const result = await sendExpoPush(messages);
    return { success: true, sent: messages.length, result };
  }

  async sendStreakReminder(userId) {
    const streak = await dbManager.getPracticeStreak(userId);
    const today = streak.practicedToday;

    if (today) {
      return {
        success: true,
        skipped: true,
        reason: 'already_practiced_today',
        streak,
      };
    }

    const body = streak.currentStreak > 0
      ? `연속 ${streak.currentStreak}일 기록을 이어가세요! 오늘 발음 연습을 잊지 마세요.`
      : '오늘 발음 연습을 시작해 보세요!';

    const push = await this.sendToUser(userId, {
      title: 'Pronunciation Master',
      body,
      data: { screen: 'home', type: 'streak_reminder', streak: streak.currentStreak },
    });

    return { ...push, streak };
  }

  async sendTestPush(userId) {
    return this.sendToUser(userId, {
      title: 'Pronunciation Master',
      body: '푸시 알림 테스트 — FCM/Expo Push 연동 OK ✅',
      data: { screen: 'profile', type: 'test' },
    });
  }
}

export const notificationManager = new NotificationManager();
