import { Platform } from 'react-native';
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import {
  SAMPLE_RATE,
  MAX_RECORDING_SEC,
  AUDIO_FORMAT,
  AUDIO_QUALITY,
} from '../utils/audioConfig';
import { isWavBase64 } from '../utils/wavEncoder';
import * as api from './api';

const IOS_QUALITY_MAP = {
  LOW: Audio.IOSAudioQuality.LOW,
  MEDIUM: Audio.IOSAudioQuality.MEDIUM,
  HIGH: Audio.IOSAudioQuality.HIGH,
  MAX: Audio.IOSAudioQuality.MAX,
};

function getIosAudioQuality() {
  return IOS_QUALITY_MAP[AUDIO_QUALITY] || Audio.IOSAudioQuality.HIGH;
}

let recordingInstance = null;
let playbackSound = null;
let durationCallback = null;
let recordingStoppedCallback = null;
let playbackFinishedCallback = null;
let isStopping = false;
let peakMeteringDb = -160;

export function getRecordingOptions() {
  if (Platform.OS === 'android') {
    return {
      isMeteringEnabled: true,
      android: {
        extension: '.m4a',
        outputFormat: Audio.AndroidOutputFormat.MPEG_4,
        audioEncoder: Audio.AndroidAudioEncoder.AAC,
        sampleRate: SAMPLE_RATE,
        numberOfChannels: 1,
        bitRate: 128000,
      },
      ios: {
        extension: '.m4a',
        audioQuality: getIosAudioQuality(),
        sampleRate: SAMPLE_RATE,
        numberOfChannels: 1,
        bitRate: 128000,
      },
      web: {
        mimeType: 'audio/webm',
        bitsPerSecond: 128000,
      },
    };
  }

  return {
    isMeteringEnabled: true,
    android: {
      extension: '.m4a',
      outputFormat: Audio.AndroidOutputFormat.MPEG_4,
      audioEncoder: Audio.AndroidAudioEncoder.AAC,
      sampleRate: SAMPLE_RATE,
      numberOfChannels: 1,
      bitRate: 128000,
    },
    ios: {
      extension: '.wav',
      audioQuality: getIosAudioQuality(),
      sampleRate: SAMPLE_RATE,
      numberOfChannels: 1,
      bitRate: 128000,
      linearPCMBitDepth: 16,
      linearPCMIsBigEndian: false,
      linearPCMIsFloat: false,
    },
    web: {
      mimeType: AUDIO_FORMAT === 'WAV' ? 'audio/wav' : 'audio/webm',
      bitsPerSecond: 128000,
    },
  };
}

export const RECORDING_OPTIONS = getRecordingOptions();

export function setDurationCallback(cb) {
  durationCallback = cb;
}

export function setRecordingStoppedCallback(cb) {
  recordingStoppedCallback = cb;
}

export function setPlaybackFinishedCallback(cb) {
  playbackFinishedCallback = cb;
}

function notifyDuration(seconds) {
  durationCallback?.(seconds);
}

function onRecordingStatusUpdate(status) {
  if (status.metering != null && Number.isFinite(status.metering)) {
    peakMeteringDb = Math.max(peakMeteringDb, status.metering);
  }
  if (!status.isRecording || status.durationMillis == null) {
    return;
  }
  const sec = status.durationMillis / 1000;
  notifyDuration(sec);
  if (sec >= MAX_RECORDING_SEC && !isStopping) {
    isStopping = true;
    stopRecording()
      .then((result) => {
        if (result) recordingStoppedCallback?.(result);
      })
      .catch((err) => {
        console.warn('Auto-stop recording failed:', err?.message || err);
      })
      .finally(() => {
        isStopping = false;
      });
  }
}

export async function initializeRecorder() {
  const permission = await Audio.requestPermissionsAsync();
  if (!permission.granted) {
    throw new Error('마이크 권한이 필요합니다. 설정에서 허용해주세요.');
  }

  await Audio.setAudioModeAsync({
    allowsRecordingIOS: true,
    playsInSilentModeIOS: true,
    staysActiveInBackground: false,
    shouldDuckAndroid: true,
    playThroughEarpieceAndroid: false,
  });

  return {
    sampleRate: SAMPLE_RATE,
    format: Platform.OS === 'android' ? 'M4A' : AUDIO_FORMAT,
    quality: AUDIO_QUALITY,
    maxDurationSec: MAX_RECORDING_SEC,
  };
}

export async function startRecording() {
  await initializeRecorder();

  if (recordingInstance) {
    await cancelRecording();
  }

  isStopping = false;
  peakMeteringDb = -160;

  // createAsync already starts recording — do NOT call startAsync again
  const { recording } = await Audio.Recording.createAsync(
    getRecordingOptions(),
    onRecordingStatusUpdate,
    200
  );

  recordingInstance = recording;
  notifyDuration(0);
  return recording;
}

export async function stopRecording() {
  if (!recordingInstance) {
    return null;
  }

  const active = recordingInstance;
  recordingInstance = null;

  let durationMs = 0;
  try {
    const status = await active.getStatusAsync();
    durationMs = status.durationMillis || 0;
    await active.stopAndUnloadAsync();
  } catch (err) {
    try {
      await active.stopAndUnloadAsync();
    } catch {
      throw new Error(err?.message || '녹음 중지에 실패했습니다');
    }
  }

  await Audio.setAudioModeAsync({
    allowsRecordingIOS: false,
    playsInSilentModeIOS: true,
  });

  const rawUri = active.getURI();
  if (!rawUri) {
    return null;
  }

  const info = await FileSystem.getInfoAsync(rawUri);
  const audioBase64 = await FileSystem.readAsStringAsync(rawUri, {
    encoding: FileSystem.EncodingType.Base64,
  });

  const isAndroidM4a = Platform.OS === 'android' || rawUri.endsWith('.m4a');
  const audioFormat = isAndroidM4a ? 'm4a' : 'wav';
  const durationSec = durationMs > 0
    ? Math.min(MAX_RECORDING_SEC, durationMs / 1000)
    : Math.min(MAX_RECORDING_SEC, Math.max(0.1, (info.size || 0) / (SAMPLE_RATE * 2)));

  const result = {
    audioUri: rawUri,
    rawUri,
    audioBase64,
    duration: durationSec,
    durationMs,
    fileSize: info.size || 0,
    peakMeteringDb: peakMeteringDb > -160 ? peakMeteringDb : null,
    isWav: !isAndroidM4a && isWavBase64(audioBase64),
    audioFormat,
    sampleRate: SAMPLE_RATE,
    recordedAt: Date.now(),
  };

  notifyDuration(durationSec);
  return result;
}

export async function cancelRecording() {
  isStopping = false;
  if (recordingInstance) {
    const active = recordingInstance;
    recordingInstance = null;
    try {
      const status = await active.getStatusAsync();
      if (status.isRecording) {
        await active.stopAndUnloadAsync();
      }
    } catch {
      try {
        await active.stopAndUnloadAsync();
      } catch {
        // already stopped
      }
    }
  }
  await stopPlayback();
  notifyDuration(0);
}

export async function playRecording(audioUri) {
  if (!audioUri) return null;

  await stopPlayback();

  await Audio.setAudioModeAsync({
    allowsRecordingIOS: false,
    playsInSilentModeIOS: true,
  });

  const { sound } = await Audio.Sound.createAsync(
    { uri: audioUri },
    { shouldPlay: true }
  );
  playbackSound = sound;

  sound.setOnPlaybackStatusUpdate((status) => {
    if (status.didJustFinish) {
      stopPlayback().catch(() => {});
      playbackFinishedCallback?.();
    }
  });

  return sound;
}

export async function stopPlayback() {
  if (playbackSound) {
    const sound = playbackSound;
    playbackSound = null;
    try {
      await sound.stopAsync();
      await sound.unloadAsync();
    } catch {
      // ignore
    }
  }
}

export function isPlaying() {
  return playbackSound !== null;
}

export async function analyzeNativeAudio(audioBase64, context) {
  return api.analyzeNativeAudio({
    audioBase64,
    audioFormat: context.audioFormat || 'wav',
    word: context.word,
    correctPronunciation: context.correctPronunciation,
    userLevel: context.userLevel || 'beginner',
  });
}

export async function analyzeNativeAudioFromRecording(recording, context) {
  const base64 = recording?.audioBase64;
  if (!base64) {
    throw new Error('녹음 데이터가 없습니다');
  }
  return analyzeNativeAudio(base64, {
    ...context,
    audioFormat: recording.audioFormat || 'wav',
  });
}

export async function getServerAudioInfo() {
  return api.getAudioInfo();
}
