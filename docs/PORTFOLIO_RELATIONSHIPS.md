# Portfolio relationships — Pronunciation Master (local view)

**Canonical registry (do not fork):**  
Repository `sangkny/projects` · Revision **`PORTFOLIO-ARCH-2026-12-03.2`** · SHA **`117d80d3337ebd450ccbf8d9a1ea05e200a71032`**

Prior revision: `PORTFOLIO-ARCH-2026-12-03.1` @ `297920876`.

| Parent document | Purpose |
|-----------------|---------|
| [PORTFOLIO-ARCHITECTURE.md](https://github.com/sangkny/projects/blob/117d80d3337ebd450ccbf8d9a1ea05e200a71032/docs/PORTFOLIO-ARCHITECTURE.md) | 12-project map, XPN-001 summary |
| [PROJECT-RELATIONSHIPS.yaml](https://github.com/sangkny/projects/blob/117d80d3337ebd450ccbf8d9a1ea05e200a71032/docs/PROJECT-RELATIONSHIPS.yaml) | Machine registry |
| [PLATFORM-ARCHITECTURE.md](https://github.com/sangkny/projects/blob/117d80d3337ebd450ccbf8d9a1ea05e200a71032/docs/PLATFORM-ARCHITECTURE.md) | Parent compose / gitlink |
| [CROSS-PROJECT-INTEGRATION.md](https://github.com/sangkny/projects/blob/117d80d3337ebd450ccbf8d9a1ea05e200a71032/docs/CROSS-PROJECT-INTEGRATION.md) | Integration narratives |

This file is the **product-local index**: role, boundaries, verification, and discrepancies. Updates here do **not** modify the parent repo.

---

## Registry snapshot (`pronunciation-master`)

| Field | Parent registry | Local verification |
|-------|-----------------|------------------|
| **id** | `pronunciation-master` | Repo name / EAS `@sangkny/pronunciation-master` |
| **ownership** | `language-product` | Same |
| **role** | `independent_product` | Standalone compose; no parent submodule |
| **relationship** | `rel-pron-indep` · **INDEPENDENT** · consumer `none` | **CONFIRMED** — no `projects` gitlink |
| **change_notification** | `none` (portfolio default) | Product still follows **XPN-001** when *this* repo is provider of breaking APIs |
| **published_checkpoint (parent)** | `a41a4d6` (registry `.2` unchanged) | **Stale** vs product tip — see **DISC-PM-PORT-001** |

---

## Dependencies and consumers

| Direction | Entity | Type | Status | Evidence |
|-----------|--------|------|--------|----------|
| — | `projects` parent compose / gateway | — | **No coupling** | Not in `.gitmodules`; no nginx upstream |
| Optional | `shared-libraries` · `@mediiot/design-system` | OPTIONAL_PACKAGE | **PROPOSED / deferred** | Not in `frontend/package.json`; [ASTRYX_UI_ADOPTION.md](./ASTRYX_UI_ADOPTION.md) |
| Advisory | `SVG-Analyzer` | DEV_TOOL | **DOCUMENTED** | Governance cross-refs only; not runtime |
| Advisory | `LookScan` | INDEPENDENT product | **DOCUMENTED** | Read-only audit boundaries in agent docs |
| — | EyeCare / Stock / HTS / SkinAI / etc. | — | **INDEPENDENT** | No imports or shared auth with this API |

**Runtime integrations verified in this repo:** PostgreSQL, Redis, Express, PWA proxy, Expo HTTP client → **CONFIRMED**. Parent shared Python mount → **not applicable**.

---

## Interface contracts vs portfolio

| Contract | Version / constraint | Verification |
|----------|---------------------|--------------|
| `POST /api/audio/analyze-native` | Product-owned; Gemini/vLLM optional | FIXTURE: `test-analyze-native.mjs` |
| JWT / SSO / API keys | Product-owned | CI: `test-phase9.sh` |
| Design system | Parent optional `0.1.x` — **not pinned** | No install — **N/A** |

---

## XPN-001 (applicable to agents in this repo)

Lightweight cross-project notification — **no forced sync** (parent `change_notification_process.id: XPN-001`).

**When agents in *this* repo must record intent (1 paragraph) and avoid silent breaking changes:**

1. **Breaking** change to `POST /api/audio/analyze-native` or mobile-facing auth/route contracts consumed by Dev Client / PWA.
2. **Proposal** to add a **mandatory** runtime dependency on parent `projects`, `shared-libraries`, or medical products.
3. **Adoption** of `@mediiot/design-system` / Astryx with semver-major or export-path change (notify portfolio if other products could mirror).
4. **Gitlink / submodule** inclusion in parent — **forbidden without human authorization** (parent XPN `forbidden` list).

**Steps (product-local):**

1. Document intent in this repo (`docs/` or handover).
2. Ask consumer owners via issue/chat if a future consumer appears; do **not** edit `sangkny/projects` from this agent.
3. Parent owner may update `PROJECT-RELATIONSHIPS.yaml` — report discrepancies below.

**Forbidden (align with parent):** automatic submodule updates, peer-repo edits, forced Design System / Astryx migration.

Detail in [docs/agent/10_PRONUNCIATION_MASTER_PROTOCOL.md](./agent/10_PRONUNCIATION_MASTER_PROTOCOL.md) § XPN-001.

---

## Discrepancies — report to parent architecture owner

| ID | Topic | Parent / expected | Actual (this repo) | Action |
|----|-------|-------------------|---------------------|--------|
| **DISC-PM-PORT-001** | `published_checkpoint` | `a41a4d6` in registry | Product tip **`9995825`** (CI green, Phase 11-6 evidence) | Parent may update checkpoint on next portfolio publish — **no gitlink** |
| **DISC-PM-PORT-002** | Design system | Optional package in portfolio | **PROPOSED only** — Tailwind local theme | No change until pilot approved |
| **DISC-PM-PORT-003** | vLLM native audio | Portfolio-independent | **SIMULATED** whisper-mock default (`SUB-PM-001`) | Not a portfolio breaking change |

**Parent notification:** file discrepancy list in PR/issue to `sangkny/projects` when owner requests portfolio refresh (agents do not push to parent).

---

## Verification log (this alignment task)

| Check | Result |
|-------|--------|
| Registry role `independent_product` vs compose | **CONFIRMED** |
| No `@mediiot/design-system` dependency | **CONFIRMED** |
| `PORT-ALLOCATION.md` present (portfolio port map) | **CONFIRMED** |
| Runtime call to parent `:8090` gateway | **NOT PRESENT** |
| Architecture diagram updated | [ARCHITECTURE.md](./ARCHITECTURE.md) |

**Alignment revision (local):** `PORTFOLIO-ALIGN-2026-12-04` (references parent `PORTFOLIO-ARCH-2026-12-03.2`).