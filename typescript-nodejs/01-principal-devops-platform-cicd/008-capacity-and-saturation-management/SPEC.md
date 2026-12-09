# 008. Capacity and saturation management — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/008`

**Initial status:** pending

**Consumers:** Checkout and Billing

**Platform owner:** assign before starting; record consumer owners and the escalation path.

Two consumers share 100 operations per model second. Checkout reserves 60 units and Billing reserves 20. Distribute spare capacity fairly while respecting per-service limits during a correlated spike.

The supplied baseline demonstrates a narrow mechanism. The required work includes all three extensions in [README.md](README.md), the acceptance criteria below and the decision log. Test success is evidence for the baseline only.

## 2. Contracts, controls and delivery

- Describe inputs, outputs, version compatibility and trusted versus untrusted data for both consumers.
- Implement the README extensions in TypeScript/Node.js, with tests that exercise failure boundaries.
- Define an upgrade or policy-change sequence, coexistence where applicable, and a recovery or rollback trigger.
- Record drift or unexpected state, policy rejections and any authorized exception. Document owner, reason and expiry for exceptions; do not silently disable a guardrail.
- Compare two designs: Fixed reservations with spare sharing versus weighted fair allocation; queueing versus early load shedding.

## 3. Measurements and failure experiment

Use operations/model-second, queue age in ticks, per-tenant deferral and synthetic cost per processed operation. Define maximum backlog and recovery-tick budgets before running the extended model.

Record exact input, commands, tool versions and observation windows. Capture baseline, injected fault and recovery separately. Use an injected clock for modeled time. Do not report model status codes or synthetic costs as production observations.

**Baseline expectations:** Baseline demand 40/20 is fully served. At demand 120/120, grants are 70/30 and deferred work is 50/90. Recovery to baseline removes deferral. Overcommitted reservations are rejected.

**Limits:** The allocator models one interval and has no real workers or persistent backlog. The unit-by-unit loop suits small capacities; explain its scaling cost before applying it to large numbers.

## 4. Platform tool practicum

**Progression:** Advanced. **Tools:** Prometheus and Grafana. Complete the three steps in [README.md](README.md) in a disposable environment. Record exact tool versions, commands, successful output, rejected or failed operation, recovery and one design trade-off in `evidence/`. Keep this practicum open until actual evidence exists.

## 5. Verification and acceptance matrix

Complete every row with an implementation path, command, observed result and evidence path. Keep unimplemented rows open.

| Criterion | Implementation / command | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Platform tool practicum: Dashboard and Prometheus queries distinguish tenant saturation, drops and recovery; the chosen policy meets or explicitly fails its predeclared budget. | pending | pending | open |
| For every tick, total grants are at most 100, each grant respects demand and limit, and reservations are honored while demand exists. | pending | pending | open |
| Conserve work: previous backlog plus arrivals equals processed plus new backlog plus dropped; every quantity is nonnegative. | pending | pending | open |
| After a three-tick spike, recover within a declared number of ticks without starving either tenant; explicitly report any missed target. | pending | pending | open |
| Reject overcommitted or invalid policy changes atomically; rollback restores the original policy and leaves accounting consistent. | pending | pending | open |
| All three required extensions have failure, boundary and recovery tests; `npm run check` and `npm test -- 008` succeed. | pending | pending | open |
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
