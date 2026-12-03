/**
 * Local analyze-native smoke (synthetic WAV). Evidence: FIXTURE / localhost.
 * Usage: node scripts/test-analyze-native.mjs [API_URL]
 */
import { setTimeout as sleep } from 'node:timers/promises';

const API = process.argv[2] || process.env.API_URL || 'http://127.0.0.1:5000';

function silentWavBase64(durationSec = 0.2) {
  const sampleRate = 16000;
  const nSamples = Math.floor(sampleRate * durationSec);
  const data = Buffer.alloc(nSamples * 2);
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]).toString('base64');
}

async function jsonFetch(url, options = {}) {
  const res = await fetch(url, options);
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = { raw: text.slice(0, 200) };
  }
  return { status: res.status, body };
}

async function main() {
  console.log('API:', API);
  const health = await jsonFetch(`${API}/api/health`);
  console.log('health', health.status, health.body);

  const info = await jsonFetch(`${API}/api/audio/info`);
  console.log('audio/info vllm.available', info.body?.vllm?.available, 'whisper', info.body?.whisper?.configured);

  const email = `native-fixture-${Date.now()}@test.local`;
  let auth = await jsonFetch(`${API}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: 'test1234', name: 'Fixture Test' }),
  });
  let token = auth.body?.token;
  if (!token) {
    auth = await jsonFetch(`${API}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: 'test1234' }),
    });
    token = auth.body?.token;
  }
  if (!token) {
    console.error('AUTH FAILED', auth.body);
    process.exit(1);
  }

  const wavB64 = silentWavBase64(0.2);
  const t0 = Date.now();
  const native = await jsonFetch(`${API}/api/audio/analyze-native`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      audioBase64: wavB64,
      audioFormat: 'wav',
      word: 'equipment',
      correctPronunciation: 'ih-KWIP-muhnt',
      userLevel: 'beginner',
    }),
  });
  const rtt = Date.now() - t0;
  console.log('analyze-native', native.status, 'provider', native.body?.provider, 'latencyMs', native.body?.latencyMs, 'rttMs', rtt);
  if (native.body?.error) console.log('error field', native.body.error);

  const invalid = await jsonFetch(`${API}/api/audio/analyze-native`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      audioBase64: 'not-audio!!!',
      audioFormat: 'wav',
      word: 'equipment',
      correctPronunciation: 'ih-KWIP-muhnt',
      userLevel: 'beginner',
    }),
  });
  console.log('invalid audio', invalid.status, invalid.body?.error || invalid.body?.message || 'ok');

  await sleep(50);
  const session2 = await jsonFetch(`${API}/api/audio/analyze-native`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      audioBase64: wavB64,
      audioFormat: 'wav',
      word: 'network',
      correctPronunciation: 'NET-wurk',
      userLevel: 'beginner',
      sessionId: `fixture-${Date.now()}`,
    }),
  });
  console.log('session isolate', session2.status, session2.body?.provider);

  process.exit(native.status >= 200 && native.status < 300 ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});