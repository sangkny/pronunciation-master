# Astryx UI adoption — Pronunciation Master

**Last updated:** 2025-12-03 (checkpoint)  
**Independent product:** This repo keeps its own release and UI authority.

## Applicability summary

| Surface | Stack | Astryx / `@mediiot/design-system` | Status |
|---------|--------|-----------------------------------|--------|
| **Web PWA** (`frontend/`) | React 18, Vite, Tailwind, Lucide | Optional; not a mandatory peer | **Deferred** — local Tailwind theme retained |
| **Mobile** (`mobile/`) | Expo 51, React Native | N/A (web design system) | **Not applicable** |
| **Backend / Grafana** | Flask, Docker, Grafana | N/A | **Not applicable** |

## Web (compatible, optional)

- **Replaceable local theme:** Category gradients, mission flows, and chart/dashboard components stay product-specific.
- **`@mediiot/design-system`:** May be added later as an **optional** dependency (no cross-repo clone required). Evaluate tokens, focus rings, and form primitives before adopting; avoid coupling release to another product’s cadence.
- **Verified at this checkpoint:** Light/dark contrast unchanged (dark-first PWA). Footer build strip: version + git SHA + build time via `BuildInfoBar` and Vite `__BUILD_META__` (see `frontend/vite.config.js`).

## Mobile & native

- RN screens, recording UX, Expo Dev Client, and store builds follow the Phase 11 roadmap — **no Astryx migration**.

## Cross-project boundaries

- Governance and port docs may reference sibling projects; **no** mandatory sync with SVG-Analyzer or shared-libraries install.
- LOOKSCAN / read-only audit boundaries unchanged.

## Next UI steps (product)

1. Pilot one design-system primitive (e.g. button or alert) behind a feature flag if a published `@mediiot/design-system` build is available locally.
2. Keep build metadata visible in staging PWA builds for beta testers.
3. Re-run responsive/keyboard checks on mission and auth flows after any token adoption.