# Agents — Pronunciation Master

Cursor and automated agents **must** follow governance v5.0 in **`docs/agent/`**.

## Quick start

1. Read **[CURSOR_HANDOVER.md](./CURSOR_HANDOVER.md)** §1 (current phase/part).
2. Read **[docs/agent/10_PRONUNCIATION_MASTER_PROTOCOL.md](./docs/agent/10_PRONUNCIATION_MASTER_PROTOCOL.md)** (architecture + constraints).
3. Use **[docs/agent/02_COMMON_MASTER_AGENT_PROMPT.md](./docs/agent/02_COMMON_MASTER_AGENT_PROMPT.md)** for Goal/Task/Constraints/DoD task contracts.
4. Consult **[docs/agent/SUBSTITUTES.yaml](./docs/agent/SUBSTITUTES.yaml)** before adding mocks or “wait for X”.
5. Portfolio role (independent product): **[docs/PORTFOLIO_RELATIONSHIPS.md](./docs/PORTFOLIO_RELATIONSHIPS.md)** — canonical parent **`PORTFOLIO-ARCH-2026-12-03.1`**.

## XPN-001 (summary)

Cross-project change notification: document breaking API or new runtime coupling here first; **no** parent/peer repo edits; **no** forced Design System. Full rules: **10** protocol § XPN-001.

## Canonical documents

| ID | File | Role |
|----|------|------|
| 00 | [docs/agent/00_AGENT_GOVERNANCE_FINAL_RULES.md](./docs/agent/00_AGENT_GOVERNANCE_FINAL_RULES.md) | Eight stages, precedence, safety, evidence |
| 01 | [docs/agent/01_SUBSTITUTE_FIRST_POLICY_FINAL.md](./docs/agent/01_SUBSTITUTE_FIRST_POLICY_FINAL.md) | Substitute-first, Reality Gates |
| 02 | [docs/agent/02_COMMON_MASTER_AGENT_PROMPT.md](./docs/agent/02_COMMON_MASTER_AGENT_PROMPT.md) | Master prompt template |
| 03 | [docs/agent/03_READ_ONLY_AUDIT_PROMPT.md](./docs/agent/03_READ_ONLY_AUDIT_PROMPT.md) | Audit-only (`AUDIT_REPORT.md`) |
| 10 | [docs/agent/10_PRONUNCIATION_MASTER_PROTOCOL.md](./docs/agent/10_PRONUNCIATION_MASTER_PROTOCOL.md) | **This project** overlay |
| — | [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Product runtime architecture + Mermaid |
| — | [docs/PORTFOLIO_RELATIONSHIPS.md](./docs/PORTFOLIO_RELATIONSHIPS.md) | Portfolio boundaries (parent SSOT external) |

Index and conflict resolutions: [docs/agent/README.md](./docs/agent/README.md).

## Git & CI (mandatory)

- **Commit only when the user explicitly asks.**
- Do not run `git config`, force-push, or push without request.
- Local verify first; avoid redundant GitHub Actions runs.

## Baseline preservation

- Approved policy: `docs/agent/00`–`03`, `10`, `11` — **do not rewrite** without explicit approval.
- Cross-project tracking (SVG-Analyzer Phase 1 evidence, Phase 2 **draft** deltas): [docs/agent/GOVERNANCE_BASELINE_PRESERVATION.md](./docs/agent/GOVERNANCE_BASELINE_PRESERVATION.md), [GOVERNANCE_DELTA_PROPOSALS.md](./docs/agent/GOVERNANCE_DELTA_PROPOSALS.md).
- Separate **authority** | **implementation** | **verification** | **release** (see preservation doc).

## Substitute-first (mandatory)

Unavailable vLLM, device mic, store signing, or LAN Metro are **B-class** — implement against registered substitutes, label **SIMULATED** where appropriate, plan swap in `SUBSTITUTES.yaml`. Do not block unrelated development.

## Audit mode

If assigned read-only governance audit: use document **03** only; write **only** `AUDIT_REPORT.md`; do not implement.

## Task report format

**Completed | Verified (simulated vs real; SUB-IDs; evidence) | Risks or Blockers | Exact Next Action**