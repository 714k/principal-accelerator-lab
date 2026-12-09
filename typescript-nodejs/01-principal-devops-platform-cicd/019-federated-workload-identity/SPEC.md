# 019. Federated workload identity — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/019`

**Initial status:** pending

Sign actual local claim bytes with HMAC and validate signature, issuer, audience and expiry for a workload token.

Assign platform and consumer owners, identify trusted inputs and describe the failure boundary. Consult the [original design specification](../../../python/01-principal-devops-platform-cicd/019-federated-workload-identity/SPEC.md) for the wider architecture questions. The TypeScript implementation tasks below are required for this variant.

## 2. Required implementation work

1. Add key IDs and overlapping verification keys to exercise issuer-key rotation.
2. Separate signing from verification and reject malformed tokens, wrong audience, future issue time and excessive lifetime. This format is educational, not JWT/OAuth.

Document contract compatibility, drift detection and a guarded migration or policy change. Record any exception with owner, approver, reason and expiry; no model response, request payload or unavailable policy service may silently grant an exception.

## 3. Platform tool practicum

**Progression:** Intermediate. **Tools:** OIDC, SPIFFE/SPIRE and Kubernetes ServiceAccounts; cloud IAM. Complete the [README practicum](README.md) with actual tool versions, commands, successful output, injected failure, recovery and one design trade-off. This requirement stays open until the integration is exercised.

## 4. Verification and acceptance

| Criterion | Command / implementation | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Additional tool coverage: Bind the workload identity to a narrowly scoped cloud IAM role, deny a cross-tenant resource request and verify access after credential rotation. Record command, failure and recovery evidence. | pending | pending | open |
| Platform tool practicum: Issue a workload identity for each tenant, deny cross-tenant access and rotate identity without interrupting an authorized request. Record success, failure and recovery with commands and tool versions. | pending | pending | open |
| Every named fixture in `fixtures.ts` produces its documented output or rejection; input objects remain unchanged. | `npm test -- 019` | pending | open |
| Add key IDs and overlapping verification keys to exercise issuer-key rotation. | pending | pending | open |
| Separate signing from verification and reject malformed tokens, wrong audience, future issue time and excessive lifetime. This format is educational, not JWT/OAuth. | pending | pending | open |
| Both consumers have baseline, fault and recovery evidence; thresholds and windows are declared before execution. | pending | pending | open |
| Version compatibility, trust boundaries, drift/exception handling and rollback triggers are documented with tests where executable. | pending | pending | open |
| Type checking and all exercise tests pass; remaining production concerns are identified without claiming them solved. | `npm run check` | pending | open |

## 5. Limits and trade-offs

This is a local decision or state model. It does not provision infrastructure, enforce a kernel boundary or establish production availability.

Compare at least two implementable designs for this scenario using your observations. Explain correctness versus latency, isolation versus reuse and operating cost. A local model result is not evidence of a browser, distributed transaction, cloud deployment or model quality unless that system was actually exercised.

## 6. Execution and decision log (ADR)

- **Date, participants, owners and versions:** pending.
- **Contracts, trust boundaries and assumptions:** pending.
- **Budgets, units and observation windows:** pending.
- **Baseline commands, results and evidence:** pending.
- **Fault, blast radius and recovery evidence:** pending.
- **Migration/coexistence and rollback trigger:** pending.
- **Drift, exceptions and expiration:** pending.
- **Alternatives, decision and measured trade-offs:** pending.
- **Residual risks and follow-up owners:** pending.

Mark this variant `done` in the [category tracker](../TRACKER.csv) only when every required row has verifiable evidence.
