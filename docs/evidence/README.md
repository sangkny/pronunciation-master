# Verification evidence (Phase 11-6+)

Synthetic fixtures only in committed JSON — **no personal voice recordings**.

| Class | Meaning |
|-------|---------|
| **FIXTURE_SYNTHETIC_WAV** | Generated WAV (silence / tone / noise) |
| **SIMULATED_WHISPER_MOCK** | `SUB-PM-001` — not pronunciation accuracy validation |
| **REAL_VLLM** | `vllm-native` provider when host vLLM is up |
| **PHYSICAL_DEVICE** | Android Dev Client on hardware — manual checklist |
| **NOT_RUN** | Not executed this checkpoint |

Latest API benchmark: `phase11-6-benchmark-latest.json` (regenerate: `node scripts/test-pronunciation-benchmark.mjs`).