# Phase 11-6 — validation evidence (checkpoint)

**Baseline:** `a41a4d6` → CI + lockfile fix (this document follows the next publish).  
**Host:** `MEDIIOT-SKLEE` (Windows + Docker Desktop).

## Evidence classes

| Class | Meaning |
|-------|---------|
| **FIXTURE** | Synthetic WAV / API script, no human voice |
| **EMULATOR** | Android emulator (not run this checkpoint) |
| **PHYSICAL_DEVICE** | Authorized real phone + Dev Client |
| **SIMULATED** | Whisper/mock or LokiJS when native stack unavailable |

## A. CI root cause (run `47070694486`, job `144129041680`)

| Item | Detail |
|------|--------|
| **Failed step** | `actions/setup-node@v4` |
| **Error** | `Some specified paths were not resolved, unable to cache dependencies.` |
| **Cause** | `cache-dependency-path` listed `backend/package-lock.json` and `frontend/package-lock.json` but **files were not in the repository**. |
| **Fix** | Commit lockfiles; CI uses `npm ci` on Node 20. |

## B. Backend & pronunciation analysis (local, FIXTURE)

| Check | Result | Notes |
|-------|--------|-------|
| `docker compose up -d` | **PASS** | `pronunciation-backend` on `:5000` |
| `GET /api/health` | **PASS** | `database: true` |
| `GET /api/audio/info` | **PASS** | `vllm.available: false`, `whisper.configured: false` → **SUB-PM-001 mock** |
| `POST /api/audio/analyze-native` (0.2s silence WAV) | **PASS** | `provider: whisper-mock`, `latencyMs ~38`, RTT ~56ms |
| Invalid base64 payload | **200** | Mock path accepts request; **not** accuracy validation |
| Second word + `sessionId` | **PASS** | Repeatable; separate session field accepted |

**Command:** `node scripts/test-analyze-native.mjs` (no consent required — synthetic audio).

**Not run:** vLLM native scoring accuracy (no Gemma 4 endpoint on host). **Not fabricated.**

## C. Android Dev Client / EAS

| Step | Status |
|------|--------|
| Docs (`docs/DEV_BUILD_ANDROID.md`) | Ready on `main` |
| EAS `development` APK on physical device | **NOT_RUN** (hardware / user keystore) |
| Recording → upload → feedback on device | **NOT_RUN** |

Continue with Expo Go / Dev Client on authorized device per dev guide when available.

## D. PWA

| Check | Result |
|-------|--------|
| `npm ci` + `npm run build` (`frontend/`) | **PASS** |
| `BuildInfoBar` | Retained |
| Astryx / `@mediiot/design-system` | **Deferred** (`docs/ASTRYX_UI_ADOPTION.md`) |

## E. Git push reliability

| Item | Detail |
|------|--------|
| `post-commit` hook | SSH `origin` → push fail; use repo-local HTTPS `pushurl` |
| **Installer** | `scripts/install-git-hooks.ps1 -HttpsPush` (local `.git/config` only) |

## Next

1. Physical Android E2E after Dev Client install (checklist in `DEV_BUILD_ANDROID.md`).
2. Optional: start vLLM/Gemma for **REAL** native provider evidence (`SUBSTITUTES.yaml` swap).
3. CI timeline (GitHub Actions `CI` workflow on `main`):
   - `47070694486` — **failure** missing `package-lock.json` for `setup-node` cache.
   - `47090654695` / `47090665850` — **failure** frontend `onnxruntime-node` CUDA binary 404 → `frontend/.npmrc`.
   - `47091100159` — **failure** smoke `test-phase9.sh` (backend never healthy; no Redis in job).
   - **`47091537311`** — **success** @ `f2f0224` (lockfiles, npm ci, Redis service, strict health wait).