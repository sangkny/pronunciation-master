# SUBSTITUTE-FIRST POLICY — FINAL v5.0

**Rule:** WAIT is not the default. Use **CONTRACT → GROUNDED SUBSTITUTE → INTEGRATE → VERIFY → SWAP TO REAL**. Preserve approved safety, permissions and regulator/clinical boundaries.

**Project registry:** [SUBSTITUTES.yaml](./SUBSTITUTES.yaml)

## Dependency classification
|Class|Meaning|Action|
|---|---|---|
|A|Specific operation crosses mandatory safety, privacy, authorization or legal boundary|Do not do that operation; continue safely independent work|
|B|Real device, live data, supplier/API/approval needed for final evidence only|Build a realistic substitute and complete the development path now|
|C|Needless prerequisite for approved development|Proceed; document why no wait is necessary|

## Allowed substitute levels
|Level|Function|Recommended use|
|---|---|---|
|L0 Contract|Interface and schema|No consumer behavior yet|
|L1 Stub|Fixed schema-conforming response|Wiring/UI only|
|L2 Fake|Stateful valid behavior|Data-driven logic, offline adapters|
|L3 Simulator|Errors, timing, distributions and transitions|Device, integration, failure modes, end-to-end|
|L4 Shadow|Compare real vs substitute; no unsafe production write|Controlled pre-swap comparison|
|L5 Real|Actual provider/data with real evidence|Actual verification and release gate|

## Eight mandatory Reality Gates
R1 Source-grounded; R2 Plausible; R3 Contract-compatible; R4 Replaceable; R5 Traceable; R6 Falsifiable; R7 Safe; R8 Registered and enforced.

## Allowed / conditional / prohibited
**Allowed:** mock APIs, provider adapters, synthetic fixtures, UI placeholders, documented dev config switches.
**Conditional dev-only:** auth bypass, payments, regulatory claims — segregation and explicit labeling required.
**Prohibited:** fake evidence presented as real; production security bypass; replacing logic under test to pass a test.

## Separation of audit and implementation
During read-only audits, record findings in `AUDIT_REPORT.md` ONLY. Do not create a registry or implement mocks until authorized.

## Strict completion report
Completed | Verified (SIMULATED vs REAL, SUB-IDs and evidence) | Risks or Blockers | Exact Next Action