# Phase 11-6 — validation evidence (checkpoint)

**Product baseline:** `3a6dc8d` → benchmark checkpoint (this doc updated on publish).  
**Portfolio:** `PORTFOLIO-ARCH-2026-12-03.2` @ `sangkny/projects` `117d80d`.  
**Host:** `MEDIIOT-SKLEE` (Windows + Docker Desktop).

## Evidence classes

| Class | Meaning |
|-------|---------|
| **FIXTURE_SYNTHETIC_WAV** | Script-generated WAV (no human voice) |
| **SIMULATED_WHISPER_MOCK** | `SUB-PM-001` — **not** accuracy ground truth |
| **REAL_VLLM** | `provider: vllm-native` when host vLLM reachable |
| **PHYSICAL_DEVICE** | Android Dev Client + mic |
| **NOT_RUN** | Not executed |

Committed JSON: [evidence/phase11-6-benchmark-latest.json](./evidence/phase11-6-benchmark-latest.json).

---

## Quantitative results (API, FIXTURE — 2026-12-04)

| Metric | Value |
|--------|--------|
| **vLLM available** | **false** (`:8010` / `:8000` unreachable) |
| **Provider** | `whisper-mock` (all scenarios) |
| **Server latency (ms)** | silence 26 · tone 76 · noise 39 |
| **RTT (ms)** | silence 33 · tone 95 · noise 54 |
| **Repeatability** (tone ×5) | p50 **71** · p95 **71** · provider stable ✓ |
| **Feedback payload** | `analysisChars` ≈ **364** per scenario |
| **Mock transcript** | always `"equipment"` (fixture word echo — **not** STT accuracy) |

**Commands:**

```powershell
docker compose up -d
node scripts/test-pronunciation-benchmark.mjs --runs=5
node scripts/test-mobile-recording-rules.mjs
node scripts/test-analyze-native.mjs
cd mobile; npx expo-doctor
```

---

## Android Dev Client E2E

| Step | Status |
|------|--------|
| Docs + EAS profiles | Ready |
| `expo-doctor` | **17/17 pass** (2026-12-04) |
| Recording → upload → AOMD on **physical device** | **NOT_RUN** — checklist in [DEV_BUILD_ANDROID.md](./DEV_BUILD_ANDROID.md) §5 |
| Emulator mic | **NOT_RUN** (metering guard blocks silence — by design) |

---

## PWA / CI

| Check | Result |
|-------|--------|
| GitHub `CI` on `3a6dc8d` | Run `47125944573` **success** |
| Design System / Astryx | **Deferred** |

---

## Limitations (explicit)

1. **Pronunciation accuracy** — not measured under mock; requires REAL vLLM or labeled speech fixtures + human review.
2. **Invalid base64** — mock path may return **200** without `error` field (see `failureHandling` in JSON).
3. **Parent registry** `published_checkpoint` still `a41a4d6` — report **DISC-PM-PORT-001** to portfolio owner.

---

## Next

1. Physical Dev Client E2E (user-authorized device, `EXPO_PUBLIC_API_URL`, `start-dev-client.ps1`).
2. Start vLLM on host `:8010` and re-run benchmark to capture **REAL_VLLM** row.
3. Optional: tighten analyze-native validation for corrupt WAV when `NODE_ENV=test`.