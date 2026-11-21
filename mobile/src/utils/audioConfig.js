export const SAMPLE_RATE = parseInt(
  process.env.EXPO_PUBLIC_AUDIO_SAMPLE_RATE || '16000',
  10
);

export const AUDIO_MAX_DURATION_MS = parseInt(
  process.env.EXPO_PUBLIC_AUDIO_MAX_DURATION || '10000',
  10
);

export const MAX_RECORDING_SEC = Math.max(1, Math.floor(AUDIO_MAX_DURATION_MS / 1000));

/** Minimum usable recording length for analysis */
export const MIN_RECORDING_SEC = 0.5;

/** Reject near-empty files (headers only) */
export const MIN_AUDIO_FILE_BYTES = 800;

/** expo-av metering dB — below this is treated as silence when metering is available */
export const MIN_PEAK_METERING_DB = -45;

export const AUDIO_FORMAT = (process.env.EXPO_PUBLIC_AUDIO_FORMAT || 'WAV').toUpperCase();

export const AUDIO_QUALITY = (process.env.EXPO_PUBLIC_AUDIO_QUALITY || 'HIGH').toUpperCase();

export function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function validateRecording(recording) {
  if (!recording?.audioBase64) {
    return { ok: false, reason: '녹음 데이터가 없습니다' };
  }
  if ((recording.duration || 0) < MIN_RECORDING_SEC) {
    return {
      ok: false,
      reason: `녹음이 너무 짧습니다 (최소 ${MIN_RECORDING_SEC}초)`,
    };
  }
  if ((recording.fileSize || 0) > 0 && recording.fileSize < MIN_AUDIO_FILE_BYTES) {
    return { ok: false, reason: '녹음 파일이 비어 있습니다. 다시 녹음해주세요.' };
  }
  if (
    recording.peakMeteringDb != null
    && recording.peakMeteringDb < MIN_PEAK_METERING_DB
  ) {
    return {
      ok: false,
      reason: '마이크 입력이 거의 없습니다. 에뮬레이터는 마이크가 없을 수 있으니 실기기에서 테스트하세요.',
    };
  }
  return { ok: true };
}

export function getRecordingStatusLabel({ isRecording, hasRecording, isPlaying }) {
  if (isRecording) return '🎤 Recording';
  if (isPlaying) return '▶️ Playing';
  if (hasRecording) return '⏸️ Stopped';
  return '⏸️ Ready';
}
