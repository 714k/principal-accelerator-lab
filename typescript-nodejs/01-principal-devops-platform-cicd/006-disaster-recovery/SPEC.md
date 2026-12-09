# 006. Disaster recovery — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/006`

**Initial status:** pending

**Consumers:** Checkout and Billing

**Platform owner:** assign before starting; record consumer owners and the escalation path.

Recover Checkout and Billing records from a snapshot when primary deployment credentials are unavailable. Validate integrity and freshness, then start dependencies before consumers.

The supplied baseline demonstrates a narrow mechanism. The required work includes all three extensions in [README.md](README.md), the acceptance criteria below and the decision log. Test success is evidence for the baseline only.

## 2. Contracts, controls and delivery

- Describe inputs, outputs, version compatibility and trusted versus untrusted data for both consumers.
- Implement the README extensions in TypeScript/Node.js, with tests that exercise failure boundaries.
- Define an upgrade or policy-change sequence, coexistence where applicable, and a recovery or rollback trigger.
- Record drift or unexpected state, policy rejections and any authorized exception. Document owner, reason and expiry for exceptions; do not silently disable a guardrail.
- Compare two designs: Full snapshots versus an append-only replay log; integrity hashes versus authenticated signed manifests.

## 3. Measurements and failure experiment

Set a 1,000 model-ms maximum backup age for the supplied scenario. Measure real local restore duration separately and define an RTO before the extended drill. Report restored count and integrity failures.

Record exact input, commands, tool versions and observation windows. Capture baseline, injected fault and recovery separately. Use an injected clock for modeled time. Do not report model status codes or synthetic costs as production observations.

**Baseline expectations:** Both records are restored, database appears before either consumer and backup age is 500 model milliseconds. A changed payload fails checksum validation.

**Limits:** The snapshot is JSON, not a transactionally consistent live database backup. SHA-256 detects accidental changes only when the expected digest is trusted; it does not authenticate the manifest. Backup age is only a recovery-point proxy.

## 4. Platform tool practicum

**Progression:** Intermediate. **Tools:** PostgreSQL, pg_dump/pg_restore and Docker Compose. Complete the three steps in [README.md](README.md) in a disposable environment. Record exact tool versions, commands, successful output, rejected or failed operation, recovery and one design trade-off in `evidence/`. Keep this practicum open until actual evidence exists.

## 5. Verification and acceptance matrix

Complete every row with an implementation path, command, observed result and evidence path. Keep unimplemented rows open.

| Criterion | Implementation / command | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Platform tool practicum: Recovery works with the primary unavailable; corrupted backup is rejected; both consumer records are present after a valid restore. | pending | pending | open |
| Restore both consumers with exact IDs and values after the primary adapter becomes unavailable. | pending | pending | open |
| Reject corruption, duplicate IDs, invalid records, future timestamps and backups older than the configured age budget; no partial replacement. | pending | pending | open |
| Start database before both consumers; reject missing dependencies and cycles; do not start consumers after a failed database readiness check. | pending | pending | open |
| Compare baseline and recovery counts and digests; preserve the previous recovery state when validation fails. | pending | pending | open |
| All three required extensions have failure, boundary and recovery tests; `npm run check` and `npm test -- 006` succeed. | pending | pending | open |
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
