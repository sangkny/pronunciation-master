import axios from 'axios';

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000';
export const DEFAULT_TIMEOUT_MS = 15000;
export const ANALYZE_TIMEOUT_MS = 90000;

const apiClientBase = axios.create({
  baseURL: API_BASE_URL,
  timeout: DEFAULT_TIMEOUT_MS,
  headers: { 'Content-Type': 'application/json' },
});

export async function pingBackend(timeoutMs = 5000) {
  const { data } = await apiClientBase.get('/health', {
    timeout: timeoutMs,
    skipGlobalErrorHandler: true,
  });
  return data;
}

if (__DEV__) {
  console.log('[api] base URL:', API_BASE_URL);
}

export default apiClientBase;
