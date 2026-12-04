# Pronunciation Master — Architecture (product SSOT)

**Ownership:** `language-product`  
**Portfolio:** MEDI-IoT independent product (#12) — see [PORTFOLIO_RELATIONSHIPS.md](./PORTFOLIO_RELATIONSHIPS.md)  
**Handover / phase:** [CURSOR_HANDOVER.md](../CURSOR_HANDOVER.md) §1  
**Agents:** [docs/agent/10_PRONUNCIATION_MASTER_PROTOCOL.md](./agent/10_PRONUNCIATION_MASTER_PROTOCOL.md)

---

## Product role

AI-assisted English pronunciation learning with ontology domains, AOMD-style feedback, SaaS tiers, Web PWA, optional Gemma 4 native audio, and Expo mobile (Phase 11). **No parent `projects` compose coupling** — standalone `docker-compose.yml` and release authority in this repository.

---

## Runtime diagram (confirmed implementation)

```mermaid
flowchart TB
  subgraph clients["Clients (CONFIRMED)"]
    PWA["Web PWA :5173\nVite + React + Tailwind"]
    MOB["Expo mobile :8081\nDev Client / Expo Go"]
  end

  subgraph core["Pronunciation Master runtime"]
    API["Express API :5000\nJWT · SSO · tiers"]
    PG[(PostgreSQL\npronunciation_master)]
    RD[(Redis\nrate limits)]
    API --> PG
    API --> RD
  end

  subgraph ai["AI adapters (SUBSTITUTE-FIRST)"]
    VLLM["vLLM native audio :8010\nhost.docker.internal"]
    WSP["Whisper / mock STT\nSUB-PM-001"]
    LMS["LM Studio :1234\nAOMD / missions"]
  end

  subgraph ops["Ops (CONFIRMED)"]
    PROM["Prometheus :9090"]
    GRAF["Grafana :3200"]
  end

  PWA -->|"/api proxy"| API
  MOB -->|"EXPO_PUBLIC_API_URL\nLAN HTTP"| API
  API --> VLLM
  API --> WSP
  API --> LMS
  API --> PROM
  PROM --> GRAF
```

**Status key:** stacks in this repo with `docker compose` = **CONFIRMED**. vLLM/LM Studio on host = **DOCUMENTED**; availability = **REAL** only when host services run (else substitutes).

---

## Portfolio context (read-only)

```mermaid
flowchart LR
  PORT["sangkny/projects\nPORTFOLIO-ARCH-2026-12-03.1"]
  PM[pronunciation-master]
  PORT -.->|registry rel-pron-indep\nINDEPENDENT · advisory| PM
  PM x--x|no git submodule\nno nginx upstream| PORT
```

Canonical portfolio diagrams: `https://github.com/sangkny/projects/blob/117d80d3337ebd450ccbf8d9a1ea05e200a71032/docs/PORTFOLIO-ARCHITECTURE.md` (`PORTFOLIO-ARCH-2026-12-03.2`).

---

## Interface contracts (product-owned)

| Contract | Route / surface | Verification |
|----------|-----------------|--------------|
| Native audio analyze | `POST /api/audio/analyze-native` | `scripts/test-analyze-native.mjs` (FIXTURE) |
| Health | `GET /api/health` | CI + local Docker |
| Mobile API base | `EXPO_PUBLIC_API_URL` | Device LAN docs |
| Auth | JWT + Enterprise SSO + API keys | `scripts/test-phase9.sh` (CI) |

Optional portfolio packages (**PROPOSED**, not implemented): `@mediiot/design-system` — [ASTRYX_UI_ADOPTION.md](./ASTRYX_UI_ADOPTION.md).

---

## Ports (host collision map)

Shared **PORT-ALLOCATION.md** with portfolio for operator collision avoidance only — **not** an application dependency on parent APIs.

---

## Related docs (no duplication)

| Topic | File |
|-------|------|
| Portfolio alignment + discrepancies | [PORTFOLIO_RELATIONSHIPS.md](./PORTFOLIO_RELATIONSHIPS.md) |
| Long-term product strategy | [LONG_TERM_STRATEGY_ONTOLOGY_AOMD_SAAS.md](./LONG_TERM_STRATEGY_ONTOLOGY_AOMD_SAAS.md) |
| Native audio contract | [../GEMMA4_NATIVE_AUDIO_IMPLEMENTATION.md](../GEMMA4_NATIVE_AUDIO_IMPLEMENTATION.md) |
| Book chapter (summary) | [../book/01_ARCHITECTURE_OVERVIEW.md](../book/01_ARCHITECTURE_OVERVIEW.md) |