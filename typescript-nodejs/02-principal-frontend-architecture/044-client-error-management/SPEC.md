# 044. Client error management — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/02-principal-frontend-architecture/044`

**Initial status:** pending

Redact synthetic email/token patterns before storing capped error samples while retaining aggregate counts across consumers.

Assign platform and consumer owners, identify trusted inputs and describe the failure boundary. Consult the [original design specification](../../../python/02-principal-frontend-architecture/044-client-error-management/SPEC.md) for the wider architecture questions. The TypeScript implementation tasks below are required for this variant.

## 2. Required implementation work

1. Replace pattern-only filtering with an allowlisted telemetry contract and an opt-in diagnostic path.
2. Add bounded fingerprint cardinality, source-map versioning and a recovery UX; test that rejected raw data never reaches a log sink.

Document contract compatibility, drift detection and a guarded migration or policy change. Record any exception with owner, approver, reason and expiry; no model response, request payload or unavailable policy service may silently grant an exception.

## 3. Tool practicum

**Progression:** Advanced. **Tools:** Sentry and OpenTelemetry web instrumentation. Complete the [README practicum](README.md) with actual tool versions, commands, successful output, injected failure, recovery and one design trade-off. This requirement stays open until the integration is exercised.

## 4. Verification and acceptance

| Criterion | Command / implementation | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Tool practicum: Capture a browser failure with release and route context, reject a payload containing private data and verify a redacted event still supports triage. Record success, failure and recovery with commands and tool versions. | pending | pending | open |
| Every named fixture in `fixtures.ts` produces its documented output or rejection; input objects remain unchanged. | `npm test -- 044` | pending | open |
| Replace pattern-only filtering with an allowlisted telemetry contract and an opt-in diagnostic path. | pending | pending | open |
| Add bounded fingerprint cardinality, source-map versioning and a recovery UX; test that rejected raw data never reaches a log sink. | pending | pending | open |
| Both consumers have baseline, fault and recovery evidence; thresholds and windows are declared before execution. | pending | pending | open |
| Version compatibility, trust boundaries, drift/exception handling and rollback triggers are documented with tests where executable. | pending | pending | open |
| Type checking and all exercise tests pass; remaining production concerns are identified without claiming them solved. | `npm run check` | pending | open |

## 5. Limits and trade-offs

This Node.js lab exercises frontend contracts and state without a browser. It does not measure real rendering, accessibility or Core Web Vitals; add browser evidence in the implementation tasks.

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
