# 010. Dependencies and cascading failures — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/010`

**Initial status:** pending

**Consumers:** Checkout and Billing

**Platform owner:** assign before starting; record consumer owners and the escalation path.

A slow shared dependency amplifies retry traffic from Checkout and Billing. Bound attempts by deadlines and isolate consumer recovery using a circuit breaker with one half-open probe.

The supplied baseline demonstrates a narrow mechanism. The required work includes all three extensions in [README.md](README.md), the acceptance criteria below and the decision log. Test success is evidence for the baseline only.

## 2. Contracts, controls and delivery

- Describe inputs, outputs, version compatibility and trusted versus untrusted data for both consumers.
- Implement the README extensions in TypeScript/Node.js, with tests that exercise failure boundaries.
- Define an upgrade or policy-change sequence, coexistence where applicable, and a recovery or rollback trigger.
- Record drift or unexpected state, policy rejections and any authorized exception. Document owner, reason and expiry for exceptions; do not silently disable a guardrail.
- Compare two designs: Unbounded retries versus deadline-limited retries plus admission control; global versus per-consumer breakers.

## 3. Measurements and failure experiment

Report attempts per original request, admitted and rejected operations, dependency concurrency and end-to-end latency. Distinguish model milliseconds from measured wrapper latency; include traffic rejected to honor the capacity budget.

Record exact input, commands, tool versions and observation windows. Capture baseline, injected fault and recovery separately. Use an injected clock for modeled time. Do not report model status codes or synthetic costs as production observations.

**Baseline expectations:** At 60 requests/model-second, four attempts produce 240 dependency attempts versus 120 under the 250 ms deadline. Five failed Checkout requests reach the dependency twice; Billing remains healthy. The recovery probe closes the circuit.

**Limits:** The starter does not execute timeouts, retries, jitter or bulkheads. A breaker does not cancel already running operations or enforce total shared capacity; separate breakers alone cannot protect a saturated shared backend.

## 4. Platform tool practicum

**Progression:** Advanced. **Tools:** OpenTelemetry Collector and Jaeger. Complete the three steps in [README.md](README.md) in a disposable environment. Record exact tool versions, commands, successful output, rejected or failed operation, recovery and one design trade-off in `evidence/`. Keep this practicum open until actual evidence exists.

## 5. Verification and acceptance matrix

Complete every row with an implementation path, command, observed result and evidence path. Keep unimplemented rows open.

| Criterion | Implementation / command | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Platform tool practicum: Traces and counters agree on attempts and rejections; the shared budget is enforced, Billing stays within its reservation and recovery closes the circuit. | pending | pending | open |
| Under a 250 ms model deadline, 100 ms attempts and 20 ms backoff admit exactly two attempts totaling 220 ms; a 99 ms deadline admits none. | pending | pending | open |
| After two failures, blocked calls do not invoke the dependency. Allow at most one half-open probe; failed probes restart cooldown. | pending | pending | open |
| A Checkout outage does not consume Billing's reserved concurrency. The shared attempt count stays within 100 per modeled second after admission control. | pending | pending | open |
| Abort timed-out work, prevent retries of non-idempotent requests, and demonstrate recovery without a simultaneous retry burst. | pending | pending | open |
| All three required extensions have failure, boundary and recovery tests; `npm run check` and `npm test -- 010` succeed. | pending | pending | open |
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
