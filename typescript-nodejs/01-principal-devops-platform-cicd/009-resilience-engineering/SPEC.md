# 009. Resilience engineering — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/009`

**Initial status:** pending

**Consumers:** Checkout and Billing

**Platform owner:** assign before starting; record consumer owners and the escalation path.

Inject delay into Checkout while Billing acts as the unaffected control. Increase the fault gradually and stop at a 25 ms observed latency boundary. Remove the fault on normal completion, abort and exceptions.

The supplied baseline demonstrates a narrow mechanism. The required work includes all three extensions in [README.md](README.md), the acceptance criteria below and the decision log. Test success is evidence for the baseline only.

## 2. Contracts, controls and delivery

- Describe inputs, outputs, version compatibility and trusted versus untrusted data for both consumers.
- Implement the README extensions in TypeScript/Node.js, with tests that exercise failure boundaries.
- Define an upgrade or policy-change sequence, coexistence where applicable, and a recovery or rollback trigger.
- Record drift or unexpected state, policy rejections and any authorized exception. Document owner, reason and expiry for exceptions; do not silently disable a guardrail.
- Compare two designs: Sequential escalating experiments with fast abort versus simultaneous broad fault injection; real timers versus deterministic clocks for tests.

## 3. Measurements and failure experiment

The supplied stop condition applies to an individual measured sample, not a p95. The extension must report p95 and error rates over the declared windows, plus total experiment duration and cleanup time.

Record exact input, commands, tool versions and observation windows. Capture baseline, injected fault and recovery separately. Use an injected clock for modeled time. Do not report model status codes or synthetic costs as production observations.

**Baseline expectations:** Normally the 40 ms Checkout stage crosses the 25 ms threshold and the 80 ms stage never runs. Cleanup sets delay to zero. On a busy machine an earlier stage can abort; record the actual stage and scheduling noise.

**Limits:** The starter probes sequentially and cannot cancel a hung custom probe. It does not create a production fault or prove regional isolation. Timer precision depends on host scheduling.

## 4. Platform tool practicum

**Progression:** Advanced. **Tools:** k6 and Toxiproxy. Complete the three steps in [README.md](README.md) in a disposable environment. Record exact tool versions, commands, successful output, rejected or failed operation, recovery and one design trade-off in `evidence/`. Keep this practicum open until actual evidence exists.

## 5. Verification and acceptance matrix

Complete every row with an implementation path, command, observed result and evidence path. Keep unimplemented rows open.

| Criterion | Implementation / command | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Platform tool practicum: The scoped fault breaches its threshold and stops safely; the recovered run returns within budget without cross-consumer failure. | pending | pending | open |
| With the deterministic clock, stop after Checkout reaches 40 ms and never execute the 80 ms stage; Billing retains zero modeled injected delay. | pending | pending | open |
| After success, threshold abort, exception and timeout, delay is zero and no injected timer remains active. | pending | pending | open |
| Reject invalid stages, expired approval and out-of-scope service targets before fault injection. | pending | pending | open |
| Produce baseline/fault/recovery observations for both consumers and explain deviations from the declared latency and error budgets. | pending | pending | open |
| All three required extensions have failure, boundary and recovery tests; `npm run check` and `npm test -- 009` succeed. | pending | pending | open |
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
