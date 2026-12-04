/**
 * Mirrors mobile/src/utils/audioConfig.js validateRecording rules (no RN import).
 * Evidence: contract check without emulator/device.
 */
const MIN_RECORDING_SEC = 0.5;
const MIN_AUDIO_FILE_BYTES = 800;
const MIN_PEAK_METERING_DB = -45;

function validateRecording(recording) {
  if (!recording?.audioBase64) return { ok: false, reason: 'no data' };
  if ((recording.duration || 0) < MIN_RECORDING_SEC) return { ok: false, reason: 'too short' };
  if ((recording.fileSize || 0) > 0 && recording.fileSize < MIN_AUDIO_FILE_BYTES) return { ok: false, reason: 'empty file' };
  if (recording.peakMeteringDb != null && recording.peakMeteringDb < MIN_PEAK_METERING_DB) {
    return { ok: false, reason: 'silence metering' };
  }
  return { ok: true };
}

const cases = [
  { name: 'valid', rec: { audioBase64: 'x', duration: 1, fileSize: 2000, peakMeteringDb: -20 }, expect: true },
  { name: 'short', rec: { audioBase64: 'x', duration: 0.1 }, expect: false },
  { name: 'silent meter', rec: { audioBase64: 'x', duration: 2, peakMeteringDb: -60 }, expect: false },
  { name: 'emulator empty', rec: { audioBase64: 'x', duration: 2, fileSize: 100 }, expect: false },
];

let failed = 0;
for (const c of cases) {
  const r = validateRecording(c.rec);
  const pass = r.ok === c.expect;
  console.log(c.name, pass ? 'OK' : 'FAIL', r.reason || '');
  if (!pass) failed += 1;
}
process.exit(failed ? 1 : 0);