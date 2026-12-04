/**
 * Phase 11-6 pronunciation API benchmark — approved SYNTHETIC fixtures only.
 * Evidence classes: FIXTURE (WAV), provider SIMULATED (whisper-mock) or REAL (vllm-native).
 *
 * Usage: node scripts/test-pronunciation-benchmark.mjs [API_URL] [--runs=N]
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const API = process.argv.find((a) => !a.startsWith('-') && a.includes('://')) || process.env.API_URL || 'http://127.0.0.1:5000';
const runsArg = process.argv.find((a) => a.startsWith('--runs='));
const RUNS = runsArg ? parseInt(runsArg.split('=')[1], 10) : 5;

function buildWavBase64({ durationSec = 0.5, sampleRate = 16000, kind = 'silence', freqHz = 440, amplitude = 0.25 }) {
  const nSamples = Math.floor(sampleRate * durationSec);
  const data = Buffer.alloc(nSamples * 2);
  for (let i = 0; i < nSamples; i += 1) {
    let sample = 0;
    if (kind === 'tone') {
      sample = amplitude * Math.sin((2 * Math.PI * freqHz * i) / sampleRate);
    } else if (kind === 'noise') {
      sample = amplitude * (Math.random() * 2 - 1);
    }
    const clipped = Math.max(-1, Math.min(1, sample));
    data.writeInt16LE(Math.round(clipped * 32767), i * 2);
  }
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
    body = { raw: text.slice(0, 300) };
  }
  return { status: res.status, body };
}

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = Math.ceil((p / 100) * sorted.length) - 1;
  return sorted[Math.max(0, idx)];
}

async function getToken() {
  const email = `bench-${Date.now()}@fixture.local`;
  let auth = await jsonFetch(`${API}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: 'test1234', name: 'Bench Fixture' }),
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
  if (!token) throw new Error(`AUTH FAILED: ${JSON.stringify(auth.body)}`);
  return token;
}

async function analyze(token, wavB64, word = 'equipment') {
  const t0 = Date.now();
  const res = await jsonFetch(`${API}/api/audio/analyze-native`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      audioBase64: wavB64,
      audioFormat: 'wav',
      word,
      correctPronunciation: 'ih-KWIP-muhnt',
      userLevel: 'beginner',
    }),
  });
  const rttMs = Date.now() - t0;
  return { ...res, rttMs };
}

async function main() {
  const report = {
    evidenceClass: 'FIXTURE_SYNTHETIC_WAV',
    api: API,
    runs: RUNS,
    timestamp: new Date().toISOString(),
    subId: 'SUB-PM-001',
    scenarios: [],
    repeatability: null,
    vllm: { available: false },
    physicalDevice: 'NOT_RUN',
    emulator: 'NOT_RUN',
  };

  const health = await jsonFetch(`${API}/api/health`);
  if (health.status !== 200) {
    console.error('Backend unhealthy', health);
    process.exit(1);
  }

  const info = await jsonFetch(`${API}/api/audio/info`);
  report.vllm.available = Boolean(info.body?.vllm?.available);
  report.vllm.url = info.body?.vllm?.url;

  const token = await getToken();

  const fixtures = [
    { id: 'silence-0.2s', kind: 'silence', durationSec: 0.2 },
    { id: 'tone-440Hz-0.5s', kind: 'tone', durationSec: 0.5, freqHz: 440 },
    { id: 'noise-0.3s', kind: 'noise', durationSec: 0.3 },
  ];

  for (const fx of fixtures) {
    const wavB64 = buildWavBase64(fx);
    const result = await analyze(token, wavB64);
    const provider = result.body?.provider ?? 'unknown';
    const inferenceClass = provider.includes('vllm') ? 'REAL_VLLM' : 'SIMULATED_WHISPER_MOCK';
    report.scenarios.push({
      fixtureId: fx.id,
      status: result.status,
      provider,
      inferenceClass,
      serverLatencyMs: result.body?.latencyMs,
      rttMs: result.rttMs,
      fallback: Boolean(result.body?.fallback),
      transcript: result.body?.transcript ?? null,
      analysisChars: (result.body?.analysis || '').length,
    });
    console.log(fx.id, result.status, provider, 'rtt', result.rttMs);
  }

  const toneWav = buildWavBase64({ kind: 'tone', durationSec: 0.4 });
  const rtts = [];
  const providers = new Set();
  for (let i = 0; i < RUNS; i += 1) {
    const r = await analyze(token, toneWav);
    rtts.push(r.rttMs);
    providers.add(r.body?.provider);
    await sleep(30);
  }
  const sorted = [...rtts].sort((a, b) => a - b);
  report.repeatability = {
    fixtureId: 'tone-440Hz-repeat',
    n: RUNS,
    rttMs: { min: sorted[0], p50: percentile(sorted, 50), p95: percentile(sorted, 95), max: sorted[sorted.length - 1] },
    providers: [...providers],
    providerStable: providers.size === 1,
  };
  console.log('repeatability p50/p95', report.repeatability.rttMs.p50, report.repeatability.rttMs.p95);

  const offlineSim = await jsonFetch(`${API}/api/audio/analyze-native`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      audioBase64: '!!!',
      audioFormat: 'wav',
      word: 'equipment',
      correctPronunciation: 'ih-KWIP-muhnt',
      userLevel: 'beginner',
    }),
  });
  report.failureHandling = {
    invalidPayload: { status: offlineSim.status, hasErrorField: Boolean(offlineSim.body?.error) },
  };

  const outPath = 'docs/evidence/phase11-6-benchmark-latest.json';
  mkdirSync('docs/evidence', { recursive: true });
  writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  console.log('Wrote', outPath);

  const ok = report.scenarios.every((s) => s.status >= 200 && s.status < 300);
  process.exit(ok ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});