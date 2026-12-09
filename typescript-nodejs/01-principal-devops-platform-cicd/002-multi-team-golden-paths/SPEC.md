# 002. Multi-team golden paths — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/002`

**Initial status:** pending

**Consumers:** Checkout and Billing

**Platform owner:** assign before starting; record consumer owners and the escalation path.

Two teams share a service template but upgrade independently. The platform owns health checks, telemetry and replica defaults; teams own labels. A manual edit must be detected before an upgrade overwrites it.

The supplied baseline demonstrates a narrow mechanism. The required work includes all three extensions in [README.md](README.md), the acceptance criteria below and the decision log. Test success is evidence for the baseline only.

## 2. Contracts, controls and delivery

- Describe inputs, outputs, version compatibility and trusted versus untrusted data for both consumers.
- Implement the README extensions in TypeScript/Node.js, with tests that exercise failure boundaries.
- Define an upgrade or policy-change sequence, coexistence where applicable, and a recovery or rollback trigger.
- Record drift or unexpected state, policy rejections and any authorized exception. Document owner, reason and expiry for exceptions; do not silently disable a guardrail.
- Compare two designs: Central enforced regeneration versus version-pinned templates with explicit field ownership.

## 3. Measurements and failure experiment

For ten renders per service, capture duration, changed fields and output digests. Budget zero unauthorized field overwrites and zero lost labels; define a local generation latency budget.

Record exact input, commands, tool versions and observation windows. Capture baseline, injected fault and recovery separately. Use an injected clock for modeled time. Do not report model status codes or synthetic costs as production observations.

**Baseline expectations:** Billing's disabled telemetry appears in the drift list and blocks migration. Checkout upgrades to v2 and rolls back to an equal v1 configuration, retaining its labels.

**Limits:** The starter generates configuration objects. It does not deploy containers or prove that changing a health endpoint preserves availability. Live probes must support coexistence before rollout.

## 4. Platform tool practicum

**Progression:** Basic. **Tools:** Docker Compose and Backstage Scaffolder. Complete the three steps in [README.md](README.md) in a disposable environment. Record exact tool versions, commands, successful output, rejected or failed operation, recovery and one design trade-off in `evidence/`. Keep this practicum open until actual evidence exists.

## 5. Verification and acceptance matrix

Complete every row with an implementation path, command, observed result and evidence path. Keep unimplemented rows open.

| Criterion | Implementation / command | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Platform tool practicum: Two consumers generate reproducibly; managed-field drift blocks apply, and rollback preserves consumer-owned labels. | pending | pending | open |
| Render each service ten times with identical inputs: byte-identical output after canonical serialization. | pending | pending | open |
| Change telemetry and replicas independently: report the exact managed field; changing only labels must not produce drift. | pending | pending | open |
| Preview produces zero file writes; applying v2 to Checkout leaves Billing on v1; rollback restores all original fields. | pending | pending | open |
| At the deviation expiry boundary, a previously allowed replica difference becomes drift and blocks an upgrade. | pending | pending | open |
| All three required extensions have failure, boundary and recovery tests; `npm run check` and `npm test -- 002` succeed. | pending | pending | open |
| Owners, trust boundaries, numeric budgets, alternatives, rollback trigger and residual risks are documented. | pending | pending | open |

## 6. Execution and decision log (ADR)

- **Environment and versions:** pending.
- **Date, participants and owners:** pending.
- **Contract and trust-boundary description:** pending.
- **Numeric budgets and observation windows:** pending.
- **Baseline commands, results and evidence:** pending.
- **Fault injection, blast radius and evidence:** pending.
- **Migration, rollback or recovery and evidence:** pending.
- **Drift / policy exceptions and expiry:** pending.
- **Alternatives and measured trade-offs:** pending.
- **Decision and rationale:** pending.
- **Limitations and follow-up with owners:** pending.

Use real outputs rather than copying expected behavior into the log. Mark `done` in the [TypeScript tracker](../TRACKER.csv) only after every row is supported by evidence.
