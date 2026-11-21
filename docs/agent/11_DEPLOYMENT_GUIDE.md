# Deployment guide — governance in this repository

**This copy:** applies to **Pronunciation Master** (adopted 2026-11-21).

## Recommended use (this repo)

**Implementation agents:** Read [AGENTS.md](../../AGENTS.md) → `00` + `01` + [10_PRONUNCIATION_MASTER_PROTOCOL.md](./10_PRONUNCIATION_MASTER_PROTOCOL.md) → use `02` block for task contracts.

**Governance audit:** Attach only `03_READ_ONLY_AUDIT_PROMPT.md`; output `AUDIT_REPORT.md` at repo root; no implementation until a separate authorized task.

**Do not** add a second framework or duplicate `docs/agent/` elsewhere.

## No-wait decision

Classify every external dependency (vLLM GPU, LM Studio, EAS build, real device mic, Play Store) as A/B/C per `01`. Continue mobile/backend work with registered substitutes in [SUBSTITUTES.yaml](./SUBSTITUTES.yaml).

## Deliberate reconciliation (project)

- Commits: user-requested only (`AGENTS.md`).
- Handover: `CURSOR_HANDOVER.md` at meaningful checkpoints.
- Substitute-first aligns with Whisper/mock fallback, offline analyze, Expo Go LokiJS — not release-grade native audio claims.

See [README.md](./README.md) in this folder for full precedence table.