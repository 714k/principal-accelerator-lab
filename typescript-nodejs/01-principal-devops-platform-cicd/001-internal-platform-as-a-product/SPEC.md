# 001. Internal platform as a product — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/001`

**Initial status:** pending

**Consumers:** Checkout and Billing

**Platform owner:** assign before starting; record consumer owners and the escalation path.

Checkout (team-a) requires queue contract v2 while Billing (team-b) remains on v1. Build a self-service provisioning capability with ownership checks, version coexistence and idempotent updates.

The supplied baseline demonstrates a narrow mechanism. The required work includes all three extensions in [README.md](README.md), the acceptance criteria below and the decision log. Test success is evidence for the baseline only.

## 2. Contracts, controls and delivery

- Describe inputs, outputs, version compatibility and trusted versus untrusted data for both consumers.
- Implement the README extensions in TypeScript/Node.js, with tests that exercise failure boundaries.
- Define an upgrade or policy-change sequence, coexistence where applicable, and a recovery or rollback trigger.
- Record drift or unexpected state, policy rejections and any authorized exception. Document owner, reason and expiry for exceptions; do not silently disable a guardrail.
- Compare two designs: A shared v2-only contract versus explicit v1/v2 coexistence; file serialization versus a transactional inventory.

## 3. Measurements and failure experiment

Use a batch of 100 local adapter requests. Record p50/p95 duration, errors, inventory size and writes per request. Set a local p95 budget before the run; label it adapter latency, not cloud provisioning time.

Record exact input, commands, tool versions and observation windows. Capture baseline, injected fault and recovery separately. Use an injected clock for modeled time. Do not report model status codes or synthetic costs as production observations.

**Baseline expectations:** Two inventory entries; repeating Billing returns `unchanged`; migrating Billing adds its dead-letter queue; rollback restores its v1 record without altering Checkout. v3 is rejected.

**Limits:** The supplied inventory exists in memory. It does not create queues, authenticate callers, serialize concurrent file writers or measure time to production.

## 4. Verification and acceptance matrix

Complete every row with an implementation path, command, observed result and evidence path. Keep unimplemented rows open.

| Criterion | Implementation / command | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Onboard both consumers and repeat each request ten times: exactly two records, no duplicate names and zero rejected valid requests. | pending | pending | open |
| Reject v3, wrong ownership, quota overflow and malformed input; persistent inventory bytes must remain unchanged after each rejection. | pending | pending | open |
| Accept the approved exception one millisecond before expiry and reject it at expiry; record approver, reason and the decision. | pending | pending | open |
| Inject one missing queue and one quota change: report both; migrate Billing v1→v2→v1 with no changes to Checkout. | pending | pending | open |
| All three required extensions have failure, boundary and recovery tests; `npm run check` and `npm test -- 001` succeed. | pending | pending | open |
| Owners, trust boundaries, numeric budgets, alternatives, rollback trigger and residual risks are documented. | pending | pending | open |

## 5. Execution and decision log (ADR)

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
