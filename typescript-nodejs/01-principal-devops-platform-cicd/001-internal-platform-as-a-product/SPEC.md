# 001. Internal platform as a product — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/001`

**Status:** in_progress (local lab done; platform tool practicum open)

**Consumers:** Checkout and Billing

**Platform owner:** Platform Engineering (inventory adapter, policy and on-call). **Consumer owners:** Checkout / team-a and Billing / team-b. Escalation: consumer on-call → Platform Engineering on-call → platform lead for exception approval.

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

## 4. Platform tool practicum

**Progression:** Basic. **Tools:** Git and Backstage. Complete the three steps in [README.md](README.md) in a disposable environment. Record exact tool versions, commands, successful output, rejected or failed operation, recovery and one design trade-off in `evidence/`. Keep this practicum open until actual evidence exists.

## 5. Verification and acceptance matrix

Complete every row with an implementation path, command, observed result and evidence path. Keep unimplemented rows open.

| Criterion | Implementation / command | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Platform tool practicum: Both services appear with distinct owners and contract versions; a missing owner or invalid reference fails validation and the corrected record succeeds. | pending | pending | open |
| Onboard both consumers and repeat each request ten times: exactly two records, no duplicate names and zero rejected valid requests. | `lab.test.ts`, `npm test -- 001` | 20 repeats returned `unchanged`; two unique records. [tests](evidence/tests.txt) | done |
| Reject v3, wrong ownership, quota overflow and malformed input; persistent inventory bytes must remain unchanged after each rejection. | `adapter.ts`, `lab.test.ts`, `npm test -- 001` | Six rejected inputs preserved byte identity; valid update recovered. [tests](evidence/tests.txt) | done |
| Accept the approved exception one millisecond before expiry and reject it at expiry; record approver, reason and the decision. | `lab.ts`, `lab.test.ts`, `npm test -- 001` | Quota 11 accepted at 11:59:59.999Z, rejected at 12:00:00.000Z; wrong owner denied. [tests](evidence/tests.txt) | done |
| Inject one missing queue and one quota change: report both; migrate Billing v1→v2→v1 with no changes to Checkout. | `compareInventory()`, `lab.test.ts`, `npm test -- 001` | Missing `billing-queue`, Checkout quota 8→9; Billing DLQ appears on v2 and disappears on rollback; Checkout remains equal. [tests](evidence/tests.txt) | done |
| All three required extensions have failure, boundary and recovery tests; `npm run check` and `npm test -- 001` succeed. | `npm run check`, `npm test -- 001`, `npm run lab -- 001` | Type check and seven tests passed; demo shows recovery. [check](evidence/check.txt), [tests](evidence/tests.txt), [demo](evidence/demo.txt) | done |
| Owners, trust boundaries, numeric budgets, alternatives, rollback trigger and residual risks are documented. | ADR below; `node 001-internal-platform-as-a-product/benchmark.ts` | 100 requests, p95 0.268 ms against 25 ms budget. [benchmark](evidence/benchmark.json) | done |

## 6. Execution and decision log (ADR)

- **Environment and versions:** local Node.js v22.22.0, npm 10.9.4, TypeScript 7.0.2; commands run from the track root. No cloud resources were created.
- **Date, participants and owners:** 2026-12-07 (America/Mexico_City); implementation by the exercise agent. Platform Engineering owns the adapter, policy and monitoring; team-a owns Checkout's desired contract; team-b owns Billing's. Escalation is consumer on-call → platform on-call → platform lead.
- **Contract and trust boundary:** untrusted request is an exact object `{service, team, version, quota}`. Runtime validation rejects unknown fields, unknown services, invalid versions and quotas. `team` is trusted only as a simulator input; production must derive it from authenticated identity. Checkout uses v2 (main queue plus DLQ, quota 8); Billing uses v1 (main queue, quota 4). v1 maximum is 10, v2 maximum 20. Output is an immutable replacement inventory and `provisioned` or `unchanged`. File adapter validates loaded JSON before replacement; it writes a temporary file in the same directory and renames on success. An unchanged request does not write.
- **Numeric budgets and observation windows:** local adapter p95 budget **25 ms**, declared in `benchmark.ts` before the run; zero errors, two records, and at most 0.02 writes/request for this two-onboard-plus-98-repeat workload. Run window 2026-12-08 02:54:09.810–02:54:09.827 UTC (2026-12-07 20:54 local). 100 sequential calls to `provisionFile()`, alternating Checkout v2/quota 8 and Billing v1/quota 4. Observed p50 **0.133 ms**, p95 **0.268 ms**, zero errors, two records, two writes / **0.02 writes per request**. This is adapter latency on a local temporary file, not cloud provisioning time. [Raw run](evidence/benchmark.json).
- **Baseline commands, results and evidence:** `npm ci`, `npm run lab -- 001`, `npm test -- 001`, `npm run check`. Baseline showed two records, Billing repeat `unchanged`, v2 migration added `billing-dlq`, v1 rollback removed it, and v3 rejected. [Baseline](evidence/baseline.txt), [baseline tests](evidence/baseline-tests.txt), [baseline check](evidence/baseline-check.txt).
- **Fault injection, blast radius and evidence:** `lab.test.ts` injects v3, wrong team, quota 11 without exception, malformed quota, unknown field and null; persistent bytes stay equal and a later valid update succeeds. Corrupt stored JSON is rejected without replacement. Drift injection deletes Billing and changes Checkout quota 8→9; report contains `billing-queue` as missing and Checkout quota as changed. These affect only the modeled inventory, not queues. [Tests](evidence/tests.txt).
- **Migration, rollback and recovery:** maintain Checkout v2 and Billing v1; probe both queues and Checkout DLQ. Change Billing's desired version to v2, provision and probe both consumers; on a failed Billing probe or unexpected drift, restore Billing v1 and probe again. The test verifies Checkout's record remains equal at each step and final inventory equals initial. [Tests](evidence/tests.txt), [demo](evidence/demo.txt).
- **Drift / policy exceptions and expiry:** `compareInventory()` reports missing queues, unexpected queues and changed quotas. Example exception: Billing v1 maximum **12**, approver **platform-lead**, reason **migration burst**, expires **2026-12-07T12:00:00.000Z**. Injected clock accepted quota 11 at 11:59:59.999Z and rejected it at expiry; wrong owner was rejected even before expiry. This is a modeled approval record passed to the API, not an authorization service. [Tests](evidence/tests.txt).
- **Alternatives and measured trade-offs:** a shared v2-only contract would force Billing's DLQ migration immediately, expanding the release blast radius. Explicit coexistence changes only Billing during its migration. File serialization gave 0.268 ms local p95 and 0.02 writes/request for this sequential workload. A transactional inventory would add storage operations and operational ownership but support concurrent writers and stronger durability; no transactional latency was measured, so no numeric comparison is claimed.
- **Decision and rationale:** retain explicit v1/v2 contracts and the file adapter for this single-writer lab. Platform Engineering owns the implementation and pays for file handling, validation, tests and drift review. Keep exception expiry enforced at request time. Move to a transactional inventory before multi-writer deployment.
- **Limitations and follow-up with owners:** Platform Engineering must add authenticated team identity, schema/version migration, file locking or transactional storage, durable audit of exceptions, and monitoring of drift and errors before production. The adapter does not create queues, serialize concurrent writers or measure time to production. Consumer owners must verify real queue probes and approve their own cutovers.

Use real outputs rather than copying expected behavior into the log. Mark `done` in the [TypeScript tracker](../TRACKER.csv) only after every row is supported by evidence.
