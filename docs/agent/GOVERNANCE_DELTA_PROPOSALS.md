# Governance Delta Proposals — DRAFT TRACKER

**Status:** `DRAFT — NOT APPROVED POLICY`  
**Rule:** Nothing in this file amends `00`–`03` until explicit human promotion. Do not auto-merge into baseline.

## Promotion gate

| Step | Actor | Outcome |
|------|-------|---------|
| 1 | Evidence from pilot + cross-project integration | Entry below with links |
| 2 | Human review | Approve / reject / defer |
| 3 | If approved | Edit `00`–`03` in controlled PR **or** extend `10` only when project-scoped |
| 4 | Ratchet (stage 8) | Smallest executable check in `scripts/` |

## Proposed deltas — pending evidence

### DELTA-CROSS-001 — API contract hash CI (SVG-Analyzer pattern)

| Field | Value |
|-------|--------|
| Trigger | SVG `SVG_ANALYZER_CONTRACT_HASH` implemented + pronunciation schema stable |
| Scope | `POST /api/audio/analyze-native` request/response hash vs fixture |
| Affects | `backend`, optional mobile client |
| Risk | False positives on intentional API change |
| Evidence required | Two repos green on same contract version |
| Status | **DEFERRED** |

### DELTA-CROSS-002 — R8 registry enforcement script

| Field | Value |
|-------|--------|
| Trigger | Repeated unregistered substitute use in agents |
| Scope | Validate `SUBSTITUTES.yaml` + grep SUB-ID markers |
| Affects | `scripts/validate-substitutes.sh` (new) |
| Evidence required | Audit finding in `AUDIT_REPORT.md` |
| Status | **DEFERRED** |

### DELTA-PM-001 — Dev Build vs Expo Go evidence label in UI

| Field | Value |
|-------|--------|
| Trigger | User confusion between Expo Go and Dev Build DB |
| Scope | ProfileScreen or boot log only |
| Policy impact | **None** — UI label only |
| Status | **DRAFT** |

### DELTA-PM-002 — SIMULATED provider badge on AOMD card

| Field | Value |
|-------|--------|
| Trigger | SVG `EXECUTION_SEAL` analogue for analysis provider |
| Scope | `GemmaAudioScreen` when `fallback: true` or `offline: true` |
| Policy impact | **None** — aligns with existing `00` evidence states |
| Status | **DRAFT** |

## SVG-Analyzer Phase 2 — capability expectations (not commitments)

When SVG implements hook IDs from `ASTRYX_ADOPTION_EVALUATION.md`:

| Hook | Executable? | Pronunciation borrow? |
|------|-------------|------------------------|
| SURFACE_REGISTRY | CI catalog | Low — different UI surface |
| CONTRACT_HASH | CI | **DELTA-CROSS-001** candidate |
| A11Y_GATE | Playwright + doctor | Medium for mobile a11y later |
| BUNDLE_BUDGET | CI size | Medium for EAS builds |
| EXECUTION_SEAL | Runtime assert | N/A (no live orders) |
| VOCAB_LINT | Enum lint | Low — ontology separate |

## Conflicts identified (no resolution applied)

| Conflict | Baseline preserved as |
|----------|------------------------|
| SVG READFIRST hierarchy vs flat `docs/agent/` here | Per-repo `AGENTS.md` wins locally |
| Full `00` text length vs abbreviated pronunciation `00` | **No auto-sync** — propose unified copy only if human approves delta to both repos |
| `PROJECT_CORE_PRINCIPLES` commit-every-handover vs governance checkpoints | Resolved in `docs/agent/README.md` (pronunciation only) |

## Changelog

| Date | Entry |
|------|--------|
| 2026-12-01 | Initial tracker; SVG Phase 1 evidence ingested read-only; no baseline edits |