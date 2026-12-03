# Agent Governance v5.0 — Pronunciation Master

**Canonical location:** `docs/agent/` (do not duplicate these files elsewhere in the repo.)

## Document roles

| File | Role | Audience |
|------|------|----------|
| [00_AGENT_GOVERNANCE_FINAL_RULES.md](./00_AGENT_GOVERNANCE_FINAL_RULES.md) | Eight-stage workflow, precedence, safety/Git/evidence rules | All agents |
| [01_SUBSTITUTE_FIRST_POLICY_FINAL.md](./01_SUBSTITUTE_FIRST_POLICY_FINAL.md) | A/B/C dependencies, Reality Gates R1–R8, registry, swap | Implementation agents |
| [02_COMMON_MASTER_AGENT_PROMPT.md](./02_COMMON_MASTER_AGENT_PROMPT.md) | Copy-ready master task contract | Cursor / CI agent prompts |
| [03_READ_ONLY_AUDIT_PROMPT.md](./03_READ_ONLY_AUDIT_PROMPT.md) | Read-only audit (**AUDIT_REPORT.md only**) | Audit assignments |
| [10_PRONUNCIATION_MASTER_PROTOCOL.md](./10_PRONUNCIATION_MASTER_PROTOCOL.md) | **This project** architecture, handover SSOT, approved substitutes | All project work |
| [11_DEPLOYMENT_GUIDE.md](./11_DEPLOYMENT_GUIDE.md) | How to roll governance into new/existing repos | Maintainers |
| [SUBSTITUTES.yaml](./SUBSTITUTES.yaml) | Registered L-level substitutes (SUB-PM-*) | Implementation + release |

**Entry point for Cursor:** repository root [AGENTS.md](../../AGENTS.md).

### Baseline preservation (v5.0)

- **Do not edit** `00`–`03` semantics without human-approved promotion.
- Cross-project / SVG-Analyzer evidence and **draft** deltas only:
  - [GOVERNANCE_BASELINE_PRESERVATION.md](./GOVERNANCE_BASELINE_PRESERVATION.md)
  - [GOVERNANCE_DELTA_PROPOSALS.md](./GOVERNANCE_DELTA_PROPOSALS.md) (`DRAFT — NOT POLICY`)

Implementation success or SVG pilot results **do not** automatically change `00`–`11`.

## Precedence (conflict resolution)

When rules disagree, apply in this order:

1. **Platform safety** and explicit **human authorization** (push, deploy, production, patient data).
2. **Approved project decisions** in `CURSOR_HANDOVER.md`, `LONG_TERM_STRATEGY_ONTOLOGY_AOMD_SAAS.md`, and `10_PRONUNCIATION_MASTER_PROTOCOL.md`.
3. **Governance v5.0** (`00`–`01`) and **substitute registry** (`SUBSTITUTES.yaml`).
4. **Repository user Git policy** — commits only when the user requests (no WIP commits; no `git config` changes).
5. Agent preference.

### Reconciliations (approved)

| Topic | Resolution |
|-------|------------|
| Handover updates | `PROJECT_CORE_PRINCIPLES.md` “매 커밋마다 CURSOR_HANDOVER” → **meaningful checkpoint** (task/phase complete), not every intermediate save. |
| Commits | Governance “meaningful local checkpoints” **and** user rule “commit only when requested” — both require **user-directed** commits unless hooks auto-fix. |
| Architecture | Do **not** replace Docker/Expo/Ontology/AOMD stack; extend via adapters per substitute-first. SSOT: `docs/ARCHITECTURE.md`. |
| Portfolio | Independent product — parent registry read-only; **XPN-001** in protocol **10**; local index `docs/PORTFOLIO_RELATIONSHIPS.md`. |
| Audio evidence | Whisper/mock/offline paths are **SIMULATED_VERIFIED** until vLLM/LM Studio real adapter passes contract tests — not clinical or release approval. |
| Read-only audit | Audit agent writes **only** `AUDIT_REPORT.md`; implementation uses `02` + `10`, not `03`. |

## Evidence states (this project)

Use labels from `00` § Registry: `SIMULATED_VERIFIED` | `REAL_INTEGRATION_PENDING` | `REAL_VERIFIED` | `RELEASE_APPROVED`.

## Related (not duplicated here)

- Handover SSOT: [CURSOR_HANDOVER.md](../../CURSOR_HANDOVER.md)
- Product principles: [PROJECT_CORE_PRINCIPLES.md](../../PROJECT_CORE_PRINCIPLES.md)
- Mobile beta / Dev Build: [DEV_BUILD_ANDROID.md](../DEV_BUILD_ANDROID.md), [BETA_TEST_SMARTPHONE.md](../BETA_TEST_SMARTPHONE.md)
- Ports: [PORT-ALLOCATION.md](../../PORT-ALLOCATION.md)

Issued: 2026-11-21 | Governance v5.0 adoption for Pronunciation Master