# 003. Platform contracts and APIs — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/003`

**Initial status:** pending

**Consumers:** Checkout and Billing

**Platform owner:** assign before starting; record consumer owners and the escalation path.

Billing needs `queueName`; Checkout needs `queueName` and numeric `quota`. A provider can publish syntactically valid JSON that still breaks a consumer. Build a compatibility gate and validate actual responses.

The supplied baseline demonstrates a narrow mechanism. The required work includes all three extensions in [README.md](README.md), the acceptance criteria below and the decision log. Test success is evidence for the baseline only.

## 2. Contracts, controls and delivery

- Describe inputs, outputs, version compatibility and trusted versus untrusted data for both consumers.
- Implement the README extensions in TypeScript/Node.js, with tests that exercise failure boundaries.
- Define an upgrade or policy-change sequence, coexistence where applicable, and a recovery or rollback trigger.
- Record drift or unexpected state, policy rejections and any authorized exception. Document owner, reason and expiry for exceptions; do not silently disable a guardrail.
- Compare two designs: Consumer-driven contracts versus provider schema validation alone; parallel endpoints versus an in-place breaking change.

## 3. Measurements and failure experiment

Run 100 local requests per version, recording status codes and p95 latency. Require zero contract failures for compatible fixtures; set a latency threshold before execution.

Record exact input, commands, tool versions and observation windows. Capture baseline, injected fault and recovery separately. Use an injected clock for modeled time. Do not report model status codes or synthetic costs as production observations.

**Baseline expectations:** v1 and additive v2 have no compatibility violations. Removing `queueName` reports both consumers. A string quota or missing required field fails payload validation.

**Limits:** The starter supports flat primitive fields only. It does not implement HTTP, JSON Schema, nested compatibility, authentication or a registry. An old contract is safe to restore only while consumers still accept it.

## 4. Platform tool practicum

**Progression:** Basic → intermediate. **Tools:** OpenAPI and contract tests; API gateway. Complete the three steps in [README.md](README.md) in a disposable environment. Record exact tool versions, commands, successful output, rejected or failed operation, recovery and one design trade-off in `evidence/`. Keep this practicum open until actual evidence exists.

## 5. Verification and acceptance matrix

Complete every row with an implementation path, command, observed result and evidence path. Keep unimplemented rows open.

| Criterion | Implementation / command | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Additional tool coverage: Put the two HTTP versions behind a local API gateway, reject an unauthenticated request and verify the gateway preserves the provider contract after recovery. Record command, failure and recovery evidence. | pending | pending | open |
| Platform tool practicum: Both versions pass consumer contracts; malformed input fails and a v2-only dependency blocks unsafe provider rollback. | pending | pending | open |
| Accept additive fields; reject removal, type changes and required-to-optional changes for fields used by either consumer. | pending | pending | open |
| Reject malformed real HTTP responses, nulls and missing required fields without treating TypeScript annotations as runtime validation. | pending | pending | open |
| The gate reports affected consumer and field and uses documented exit statuses; tests assert the process exit status. | pending | pending | open |
| Run requests to both versions during migration and rollback. Record failures; show when a v2-dependent consumer prevents rollback to v1. | pending | pending | open |
| All three required extensions have failure, boundary and recovery tests; `npm run check` and `npm test -- 003` succeed. | pending | pending | open |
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
