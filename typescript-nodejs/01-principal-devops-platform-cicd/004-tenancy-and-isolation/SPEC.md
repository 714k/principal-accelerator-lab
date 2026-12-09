# 004. Tenancy and isolation model — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/004`

**Initial status:** pending

**Consumers:** Checkout and Billing

**Platform owner:** assign before starting; record consumer owners and the escalation path.

Checkout and Billing share a worker platform. Checkout has four reserved resource units; Billing has two. A noisy consumer must not allocate or release another consumer's resources.

The supplied baseline demonstrates a narrow mechanism. The required work includes all three extensions in [README.md](README.md), the acceptance criteria below and the decision log. Test success is evidence for the baseline only.

## 2. Contracts, controls and delivery

- Describe inputs, outputs, version compatibility and trusted versus untrusted data for both consumers.
- Implement the README extensions in TypeScript/Node.js, with tests that exercise failure boundaries.
- Define an upgrade or policy-change sequence, coexistence where applicable, and a recovery or rollback trigger.
- Record drift or unexpected state, policy rejections and any authorized exception. Document owner, reason and expiry for exceptions; do not silently disable a guardrail.
- Compare two designs: Dedicated pools with stronger isolation versus a shared pool with enforceable reservations.

## 3. Measurements and failure experiment

For 100 mixed allocation/release operations, capture admitted/rejected counts and peak usage per tenant. Require zero unauthorized operations, zero leaked units and no capacity overshoot.

Record exact input, commands, tool versions and observation windows. Capture baseline, injected fault and recovery separately. Use an injected clock for modeled time. Do not report model status codes or synthetic costs as production observations.

**Baseline expectations:** A fifth Checkout unit is rejected; Billing cannot allocate in Checkout; Billing still obtains two units. Releasing both leases returns usage to zero.

**Limits:** This in-process accounting model does not enforce OS, container or Kubernetes isolation. It has no authentication, network policy or distributed quota coordinator.

## 4. Platform tool practicum

**Progression:** Intermediate. **Tools:** Kubernetes, kubectl and RBAC. Complete the three steps in [README.md](README.md) in a disposable environment. Record exact tool versions, commands, successful output, rejected or failed operation, recovery and one design trade-off in `evidence/`. Keep this practicum open until actual evidence exists.

## 5. Verification and acceptance matrix

Complete every row with an implementation path, command, observed result and evidence path. Keep unimplemented rows open.

| Criterion | Implementation / command | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Platform tool practicum: Cross-namespace and over-quota operations are denied; a valid tenant operation succeeds after cleanup, with actual API responses recorded. | pending | pending | open |
| At capacity, reject excess work without changing either tenant's usage; Billing retains its full reservation under Checkout overload. | pending | pending | open |
| Deny cross-tenant acquisition and release; record the rejected actor and target without modifying the lease. | pending | pending | open |
| After exceptions, expiration and repeated release, usage is never negative and returns to zero; each lease is reclaimed once. | pending | pending | open |
| Reject a configuration whose reservations exceed total capacity; demonstrate two tenants sharing the valid pool. | pending | pending | open |
| All three required extensions have failure, boundary and recovery tests; `npm run check` and `npm test -- 004` succeed. | pending | pending | open |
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
