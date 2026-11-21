import apiClient, { ANALYZE_TIMEOUT_MS } from './apiClientBase';
import { useAppStore } from '../store/useAppStore';
import { navigateToLogin } from '../navigation/navigationRef';
import { getLocalUserId, saveAnalysisLocal } from './localDbService';

export { API_BASE_URL } from './apiClientBase';

let interceptorsReady = false;

export function setupApiInterceptors() {
  if (interceptorsReady) return;
  interceptorsReady = true;

  apiClient.interceptors.request.use((config) => {
    const { token } = useAppStore.getState();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.config?.skipGlobalErrorHandler) {
        return Promise.reject(error);
      }

      const { status } = error.response || {};
      const { setError, logout } = useAppStore.getState();

      if (status === 401) {
        setError('세션이 만료되었습니다. 다시 로그인해주세요.');
        logout().then(() => navigateToLogin());
      } else if (status === 429) {
        setError('요청이 너무 많습니다. 잠시 후 다시 시도해주세요.');
      } else if (status >= 500) {
        setError('서버 오류가 발생했습니다.');
      } else if (!error.response) {
        const isTimeout = error.code === 'ECONNABORTED';
        setError(
          isTimeout
            ? '서버 응답 시간이 초과되었습니다. 잠시 후 다시 시도해주세요.'
            : '네트워크 연결을 확인해주세요.'
        );
      }

      return Promise.reject(error);
    }
  );
}

export async function analyzeNativeWithOffline({
  word,
  correctPronunciation,
  userLevel,
  audioBase64,
  audioUri = '',
  audioDuration = 0,
  audioFormat = 'wav',
}) {
  const { isOnline, user, token } = useAppStore.getState();
  const userId = getLocalUserId(user, token);
  const payload = {
    audioBase64,
    audioFormat,
    word,
    correctPronunciation,
    userLevel,
  };

  const saveOffline = async (analysisPayload, synced = false) => {
    await saveAnalysisLocal({
      userId,
      word,
      audioUri,
      audioDuration,
      payload: analysisPayload,
      synced,
      confidence: analysisPayload.confidence || 0,
    });
    return {
      ...analysisPayload,
      offline: !synced,
      word,
    };
  };

  if (!isOnline) {
    const offlineResult = await saveOffline({
      analysis: 'Offline - 나중에 동기화됩니다',
      provider: 'local',
      offline: true,
    });
    useAppStore.getState().setError(null);
    return offlineResult;
  }

  try {
    const { data } = await apiClient.post('/api/audio/analyze-native', payload, {
      timeout: ANALYZE_TIMEOUT_MS,
      skipGlobalErrorHandler: true,
    });
    await saveAnalysisLocal({
      userId,
      word,
      audioUri,
      audioDuration,
      payload: data,
      synced: true,
      confidence: data.confidence || 0,
    });
    useAppStore.getState().setError(null);
    return data;
  } catch (error) {
    if (!error.response) {
      const offlineResult = await saveOffline({
        analysis: 'Offline - 나중에 동기화됩니다',
        provider: 'local',
        offline: true,
      });
      useAppStore.getState().setError(null);
      return offlineResult;
    }
    throw error;
  }
}

export default apiClient;
