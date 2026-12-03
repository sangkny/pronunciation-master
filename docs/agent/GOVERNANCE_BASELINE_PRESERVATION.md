# Governance Baseline Preservation — Pronunciation Master

**Status:** ACTIVE TRACKING (not policy)  
**Issued:** 2026-12-01  
**Authority:** Approved semantics remain in `00`–`03`, `10`, `11` only. **This file does not amend them.**

## Goal

Preserve the v5.0 governance baseline while executable governance capabilities evolve elsewhere (e.g. SVG-Analyzer). Separate **authority**, **implementation**, **verification**, and **release** status.

## Canonical baseline (unchanged)

| Doc | Role | Mutability |
|-----|------|------------|
| `00_AGENT_GOVERNANCE_FINAL_RULES.md` | Common rules v5.0 | **Frozen** — propose edits via `GOVERNANCE_DELTA_PROPOSALS.md` only |
| `01_SUBSTITUTE_FIRST_POLICY_FINAL.md` | Substitute-first | **Frozen** |
| `02_COMMON_MASTER_AGENT_PROMPT.md` | Master prompt | **Frozen** |
| `03_READ_ONLY_AUDIT_PROMPT.md` | Audit-only | **Frozen** |
| `10_PRONUNCIATION_MASTER_PROTOCOL.md` | Project overlay | **Frozen** unless explicit human approval |
| `11_DEPLOYMENT_GUIDE.md` | Roll-in guide | **Frozen** |
| `SUBSTITUTES.yaml` | Implementation registry | **May append** SUB-PM-* only; no policy promotion |

**Three common policies** = `00` + `01` + `02` (per deployment guide). `03` is audit overlay, `10`/`11` are project/deployment.

**Entry:** [AGENTS.md](../../AGENTS.md) → this directory.

## Status dimensions (keep distinct)

| Dimension | Meaning | Example (this repo) |
|-----------|---------|---------------------|
| **Authority** | Human-approved policy text | v5.0 `00`–`03` |
| **Implementation** | Code/scripts/hooks that enforce or assist | `SUBSTITUTES.yaml`, `validateRecording`, EAS profiles |
| **Verification** | Evidence level | `SIMULATED_VERIFIED` (Whisper fallback), `REAL_INTEGRATION_PENDING` (Dev Build) |
| **Release** | Store/production approval | `RELEASE_APPROVED` — **not** inferred from dev success |

> Implementation success ≠ policy approval. Pilot completion ≠ baseline rewrite.

## Cross-project evidence — SVG-Analyzer (read-only)

**Source repo (external):** `SVG-Stock-Recommend-MVP` (Investment Evidence Engine / Analyzer track).  
**Not copied into this repo** — cite paths only.

### Phase 1 — supporting evidence (observed)

| Evidence | Location (external) | Label |
|----------|---------------------|-------|
| Common governance v5.0 deployed | `SVG-Stock-Recommend-MVP/docs/agent/00`–`03`, `11` | AUTHORITY_ALIGNED |
| Project overlay | `docs/agent/projects/SVG_INVESTMENT_EVIDENCE_ENGINE_PROTOCOL.md` | AUTHORITY (SVG-specific) |
| Astryx pilot **local verified** | `docs/architecture/astryx-dashboard-pilot-v1.md` → `ASTRYX_DASHBOARD_PILOT_LOCAL_VERIFIED` | **IMPLEMENTATION / SIMULATED_VERIFIED** |
| Pilot code isolation | `frontend-astryx-pilot/` (React 19 / Next 15) | IMPLEMENTATION |
| Production frontend unchanged | `frontend/` React 18 / Next 14 | AUTHORITY preserved |
| **SVG_ANALYZER_* hooks** (6 IDs) | `ASTRYX_ADOPTION_EVALUATION.md` § Future governance integration | **DRAFT / NOT IMPLEMENTED** |

Hook IDs (documented only in Phase 1):  
`SVG_ANALYZER_SURFACE_REGISTRY`, `CONTRACT_HASH`, `A11Y_GATE`, `BUNDLE_BUDGET`, `EXECUTION_SEAL`, `VOCAB_LINT`.

### Phase 2 — track only (no auto-promotion)

See [GOVERNANCE_DELTA_PROPOSALS.md](./GOVERNANCE_DELTA_PROPOSALS.md) § SVG-Analyzer and cross-project.

## This repo — duplication / conflict check (no rewrite)

| Check | Result |
|-------|--------|
| Parallel `docs/agent/` elsewhere in **this** repo? | **No** — single canonical tree |
| `00`–`03` vs SVG-Stock copies | **Separate repos**; content may differ slightly — **UNVERIFIED byte-identity**; not merged automatically |
| `MASTER_GOVERNANCE.md` / READFIRST (SVG) vs `00` here | Different products — **no conflict** if agents use per-repo `AGENTS.md` |
| Pronunciation `10` vs SVG project protocol | **No overlap** — project overlays are independent |
| User Git rule (commit on request) vs `00` checkpoints | Reconciled in [README.md](./README.md) § Precedence |

## Pilot findings → pronunciation (informational only)

| SVG pilot lesson | Pronunciation relevance | Proposed delta ID |
|------------------|-------------------------|-----------------|
| Isolate pilot (`frontend-astryx-pilot`) | EAS Dev Build vs Expo Go split | **DELTA-PM-001** (already practice; document link in 10) |
| Execution seal / no live implication | No live trading N/A; API SIMULATED labels | **DELTA-PM-002** (optional UI badge — draft only) |
| Contract hash CI gate | `/api/audio/analyze-native` schema | **DELTA-CROSS-001** (await cross-project evidence) |
| Analyzer hooks not implemented in P1 | R8 enforcement gap | **DELTA-CROSS-002** |

## Definition of done (this preservation task)

- [x] Baseline `00`–`11` semantics **not modified** in this action
- [x] SVG Phase 1 evidence **recorded** with external paths
- [x] Phase 2 / pilot items in **draft** tracker only
- [x] Authority / implementation / verification / release **separated**
- [x] No rollout, push, or deployment

## Exact next action (implementation, when authorized)

After cross-project integration evidence exists: review `GOVERNANCE_DELTA_PROPOSALS.md`, approve **one** delta, implement smallest hook (e.g. SUBSTITUTES R8 script) — **separate task**, not policy edit.