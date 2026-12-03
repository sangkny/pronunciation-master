# Pronunciation Master — Agent Protocol (Project Overlay) v5.0

**Issued:** 2026-11-21 | **Status:** authoritative for agent scope alongside `CURSOR_HANDOVER.md`

## GOAL (product)

AI-assisted English pronunciation learning: Web PWA + Express API + optional Gemma 4 native audio + Expo mobile (Phase 11). Ontology domains, AOMD-style feedback, SaaS tiers, offline cache, push reminders.

## Approved architecture (do not replace)

| Layer | Stack | SSOT |
|-------|--------|------|
| Backend | Node/Express, PostgreSQL, Redis, JWT, `/api/audio/analyze-native` | `backend/`, `docker-compose.yml` |
| AI audio | vLLM `input_audio` → Whisper/mock fallback | `gemma4NativeAudioService.js`, `GEMMA4_NATIVE_AUDIO_IMPLEMENTATION.md` |
| Host LLM | LM Studio `host.docker.internal:1234` | `docker-compose.yml` env |
| Frontend | Vite React PWA, relative `/api` proxy | `frontend/` |
| Mobile | Expo 51, WatermelonDB (SQLite dev build / Loki Expo Go) | `mobile/`, `docs/DEV_BUILD_ANDROID.md` |
| Ops | Prometheus/Grafana, `PORT-ALLOCATION.md` | `monitoring/` |

**Strategy / handover:** `LONG_TERM_STRATEGY_ONTOLOGY_AOMD_SAAS.md`, **`CURSOR_HANDOVER.md`** (current phase/part).

## Current phase (as of adoption)

| Item | Value |
|------|--------|
| Phase | **11 — Mobile app** |
| Status | Parts 11-1–11-5 ✅; **11-6 EAS Dev Build / store** in progress |
| Approved mobile work | Android dev APK, Metro LAN/tunnel, real-device recording + analyze, beta checklist |
| Evidence label | Mobile E2E on real device = **REAL_INTEGRATION_PENDING** until vLLM L5 verified |

Agents must **read `CURSOR_HANDOVER.md` §1** before changing scope; update handover only when completing a meaningful checkpoint (user may request commit separately).

## SUBSTITUTE-FIRST map (B-class, develop now)

| Dependency | Substitute | SUB-ID | Evidence |
|------------|------------|--------|----------|
| vLLM Gemma native audio | Whisper / mock STT + heuristic AOMD text | SUB-PM-001 | SIMULATED_VERIFIED |
| LM Studio on host | Env URL stub; container reachability | SUB-PM-002 | REAL when host running |
| Mobile offline API | `analyzeNativeWithOffline` → local WatermelonDB | SUB-PM-003 | SIMULATED_VERIFIED |
| Expo Go DB | LokiJS adapter | SUB-PM-004 | SIMULATED_VERIFIED (non-persistent) |
| EAS dev SQLite | Dev build APK | SUB-PM-005 | REAL_INTEGRATION_PENDING |
| Physical microphone (emulator) | Block analyze via `validateRecording` + user message | SUB-PM-006 | SIMULATED_VERIFIED |

Full fields: [SUBSTITUTES.yaml](./SUBSTITUTES.yaml).

## Contracts (do not break)

- **Analyze native:** `POST /api/audio/analyze-native` — `audioBase64`, `audioFormat` (`wav` | `m4a`), `word`, `correctPronunciation`, `userLevel`.
- **Mobile API base:** `EXPO_PUBLIC_API_URL` (LAN IP for device).
- **Audio capture:** Android `.m4a`; metering-based silence guard in `validateRecording`.
- **Ports:** Grafana **3200** (Windows Hyper-V); vLLM **8010** — see `PORT-ALLOCATION.md`.

## Portfolio alignment (read-only)

| Item | Value |
|------|--------|
| Parent registry | `sangkny/projects` **`PORTFOLIO-ARCH-2026-12-03.1`** (`297920876882772beb6f08ce8f3e76b28566b489`) |
| This product | `#12 pronunciation-master` · **INDEPENDENT** · `language-product` |
| Local index | [docs/PORTFOLIO_RELATIONSHIPS.md](../PORTFOLIO_RELATIONSHIPS.md) · [docs/ARCHITECTURE.md](../ARCHITECTURE.md) |

No parent compose coupling, no peer-repo edits, no mandatory Design System.

## XPN-001 (cross-project notification — agents)

Applies **XPN-001** from parent `PROJECT-RELATIONSHIPS.yaml` when work is portfolio-visible:

**Triggers (this repo as provider):** breaking `analyze-native` or mobile auth/API contract; new mandatory runtime dep on parent/shared/medical products; design-system major adoption; submodule/gitlink proposal.

**Steps:** (1) one-paragraph intent in this repo’s docs/handover; (2) notify consumer owners if any — today **consumer: none**; (3) report registry drift to parent owner (e.g. checkpoint SHA); (4) do **not** edit `sangkny/projects` or consumers’ repos from this agent.

**Forbidden:** automatic gitlink updates, peer-repo edits, forced Astryx/Design System migration, clinical merges without authorization.

Default portfolio `change_notification: none` for `rel-pron-indep` does **not** waive internal contract discipline above.

## Agent constraints (project-specific)

1. **No new frameworks** unless substitute-first and user-approved; extend existing services/adapters.
2. **No clinical/regulatory claims** from simulated audio feedback.
3. **Git:** commit/push only on **explicit user request**; never `git config` changes; no force-push to main.
4. **CI:** prefer local `scripts/test-phase11.sh`, `test-monitoring.sh` before cloud CI.
5. **Security:** do not commit secrets (`.env`, tokens); placeholder Stripe keys in compose are dev-only.
6. **User language:** Korean for user-facing agent replies (Cursor user rule).
7. **Audit mode:** `03` prompt only; write `AUDIT_REPORT.md` alone.

## Verification commands (local)

```powershell
docker compose up -d --build
curl http://localhost:5000/health
cd mobile; npm run doctor
powershell -File scripts/setup-smartphone-access.ps1
powershell -File scripts/start-dev-client.ps1
```

```bash
bash scripts/test-phase11.sh
```

## Definition of done (typical implementation task)

- Bounded diff; matches handover phase.
- Local command evidence attached in report.
- Substitute changes update `SUBSTITUTES.yaml` if new B-dependency.
- `CURSOR_HANDOVER.md` updated if phase/part boundary crossed (when user commits).

## Report format

**Completed | Verified (SIMULATED/REAL, SUB-IDs, commands) | Risks or Blockers | Exact Next Action**