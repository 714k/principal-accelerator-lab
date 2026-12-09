# 005. Multi-region architecture — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/005`

**Initial status:** pending

**Consumers:** Checkout and Billing

**Platform owner:** assign before starting; record consumer owners and the escalation path.

East is the initial writer and West receives asynchronous replication. One acknowledged Billing write is missing in West when failover is requested. Promotion must check a loss budget and fence the previous writer.

The supplied baseline demonstrates a narrow mechanism. The required work includes all three extensions in [README.md](README.md), the acceptance criteria below and the decision log. Test success is evidence for the baseline only.

## 2. Contracts, controls and delivery

- Describe inputs, outputs, version compatibility and trusted versus untrusted data for both consumers.
- Implement the README extensions in TypeScript/Node.js, with tests that exercise failure boundaries.
- Define an upgrade or policy-change sequence, coexistence where applicable, and a recovery or rollback trigger.
- Record drift or unexpected state, policy rejections and any authorized exception. Document owner, reason and expiry for exceptions; do not silently disable a guardrail.
- Compare two designs: Asynchronous replication with explicit loss approval versus synchronous acknowledgement with higher write latency.

## 3. Measurements and failure experiment

Report missing acknowledged IDs, missing-write count, model recovery time and replication lag. A write-count budget is not a time-based RPO; calculate both when timestamps become available.

Record exact input, commands, tool versions and observation windows. Capture baseline, injected fault and recovery separately. Use an injected clock for modeled time. Do not report model status codes or synthetic costs as production observations.

**Baseline expectations:** A zero-loss promotion is rejected without changing the writer. Allowing one lost write promotes West and reports `order-b`. Old tokens fail; replay and replication allow zero-loss failback.

**Limits:** All replicas and epochs are in one process. The baseline reads the old primary to calculate loss and overwrites snapshots on replication. It does not implement consensus, durable fencing or network partitions.

## 4. Platform tool practicum

**Progression:** Intermediate. **Tools:** Terraform or OpenTofu; load balancer and cloud network routing. Complete the three steps in [README.md](README.md) in a disposable environment. Record exact tool versions, commands, successful output, rejected or failed operation, recovery and one design trade-off in `evidence/`. Keep this practicum open until actual evidence exists.

## 5. Verification and acceptance matrix

Complete every row with an implementation path, command, observed result and evidence path. Keep unimplemented rows open.

| Criterion | Implementation / command | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Additional tool coverage: Route test traffic between primary and standby through a disposable load balancer, fail the primary and verify the stale writer stays fenced. Record command, failure and recovery evidence. | pending | pending | open |
| Platform tool practicum: A reviewed plan identifies both regions; an exercised failover proves the selected RTO/RPO and rejects a stale primary writer. | pending | pending | open |
| Replicated Checkout and Billing writes survive normal failover with zero missing IDs; a zero-loss policy blocks lagging promotion. | pending | pending | open |
| Every pre-promotion writer token is rejected after promotion and again after failback, even if the region name matches. | pending | pending | open |
| Replay of the same ID and content is idempotent; reuse with different content is rejected. | pending | pending | open |
| Demonstrate promotion with an unreadable old primary, compare measured model RTO with 5,000 ms, and record any approved loss separately from recovery. | pending | pending | open |
| All three required extensions have failure, boundary and recovery tests; `npm run check` and `npm test -- 005` succeed. | pending | pending | open |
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
