const EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send';

export async function sendExpoPush(messages) {
  const batch = Array.isArray(messages) ? messages : [messages];
  if (batch.length === 0) {
    return { success: true, tickets: [] };
  }

  const response = await fetch(EXPO_PUSH_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(batch.length === 1 ? batch[0] : batch),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.errors?.[0]?.message || `Expo push failed (${response.status})`);
  }

  return data;
}

export function buildPushMessage(expoPushToken, { title, body, data = {} }) {
  return {
    to: expoPushToken,
    sound: 'default',
    title,
    body,
    data,
    priority: 'high',
    channelId: 'practice',
  };
}
