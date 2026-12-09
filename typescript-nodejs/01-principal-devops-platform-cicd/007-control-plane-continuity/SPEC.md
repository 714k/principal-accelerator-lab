# 007. Control plane continuity — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/007`

**Initial status:** pending

**Consumers:** Checkout and Billing

**Platform owner:** assign before starting; record consumer owners and the escalation path.

The deployment controller crashes after updating Checkout to v2 while Billing still runs v1. Existing service state must remain usable, and reconciliation must resume without repeating successful work.

The supplied baseline demonstrates a narrow mechanism. The required work includes all three extensions in [README.md](README.md), the acceptance criteria below and the decision log. Test success is evidence for the baseline only.

## 2. Contracts, controls and delivery

- Describe inputs, outputs, version compatibility and trusted versus untrusted data for both consumers.
- Implement the README extensions in TypeScript/Node.js, with tests that exercise failure boundaries.
- Define an upgrade or policy-change sequence, coexistence where applicable, and a recovery or rollback trigger.
- Record drift or unexpected state, policy rejections and any authorized exception. Document owner, reason and expiry for exceptions; do not silently disable a guardrail.
- Compare two designs: A controller on every request path versus asynchronous reconciliation of independently serving workloads.

## 3. Measurements and failure experiment

Record real probe error rate and p95 latency, model update count, drift age and real convergence duration. Set a convergence budget before the drill; the supplied status field is not an availability measurement.

Record exact input, commands, tool versions and observation windows. Capture baseline, injected fault and recovery separately. Use an injected clock for modeled time. Do not report model status codes or synthetic costs as production observations.

**Baseline expectations:** During the simulated outage, Checkout serves v2 and Billing serves v1 with modeled status 200. Resuming converges to v2 with exactly two total updates; a second reconcile changes nothing. Rollback returns both to v1.

**Limits:** The starter is an in-memory model; `serve()` returns a modeled status and does not contact a running workload. A process restart loses its state until the persistence extension is implemented.

## 4. Platform tool practicum

**Progression:** Intermediate → advanced. **Tools:** Kubernetes, Kustomize and Argo CD. Complete the three steps in [README.md](README.md) in a disposable environment. Record exact tool versions, commands, successful output, rejected or failed operation, recovery and one design trade-off in `evidence/`. Keep this practicum open until actual evidence exists.

## 5. Verification and acceptance matrix

Complete every row with an implementation path, command, observed result and evidence path. Keep unimplemented rows open.

| Criterion | Implementation / command | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Platform tool practicum: Both consumers remain available during controller loss; stale desired state is rejected and reconciliation restores the intended generation. | pending | pending | open |
| Crash after zero and one updates; recovery converges to the desired state without duplicate applied updates. | pending | pending | open |
| During a fixed ten-second local controller outage, collect at least 100 probes per consumer with zero failed responses from the data plane. | pending | pending | open |
| Reject stale generations without mutation; a malformed desired revision must not partially update either service. | pending | pending | open |
| Demonstrate rollback and restart, comparing persisted state and consumer responses before and after recovery. | pending | pending | open |
| All three required extensions have failure, boundary and recovery tests; `npm run check` and `npm test -- 007` succeed. | pending | pending | open |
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
