# 020. Frontend authentication and sessions — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/02-principal-frontend-architecture/020`

**Initial status:** pending

Coordinate concurrent expired-session requests with a single shared refresh promise and deny every request after revocation.

Assign platform and consumer owners, identify trusted inputs and describe the failure boundary. Consult the [original design specification](../../../python/02-principal-frontend-architecture/020-frontend-authentication-and-sessions/SPEC.md) for the wider architecture questions. The TypeScript implementation tasks below are required for this variant.

## 2. Required implementation work

1. Add token generations, refresh cancellation and a logout event that invalidates a pending refresh result.
2. Coordinate two browser tabs and verify refresh failure, recovery and revocation without leaking tokens into telemetry.

Document contract compatibility, drift detection and a guarded migration or policy change. Record any exception with owner, approver, reason and expiry; no model response, request payload or unavailable policy service may silently grant an exception.

## 3. Tool practicum

**Progression:** Intermediate. **Tools:** Playwright and OIDC test provider; OAuth 2.0 authorization code flow. Complete the [README practicum](README.md) with actual tool versions, commands, successful output, injected failure, recovery and one design trade-off. This requirement stays open until the integration is exercised.

## 4. Verification and acceptance

| Criterion | Command / implementation | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Additional tool coverage: Use a local OIDC provider with OAuth 2.0 authorization code and PKCE, reject a wrong audience or expired token and verify a fresh session restores access. Record command, failure and recovery evidence. | pending | pending | open |
| Tool practicum: Exercise login, renewal and logout in a browser, inject an expired session and verify protected data disappears across tabs. Record success, failure and recovery with commands and tool versions. | pending | pending | open |
| Every named fixture in `fixtures.ts` produces its documented output or rejection; input objects remain unchanged. | `npm test -- 020` | pending | open |
| Add token generations, refresh cancellation and a logout event that invalidates a pending refresh result. | pending | pending | open |
| Coordinate two browser tabs and verify refresh failure, recovery and revocation without leaking tokens into telemetry. | pending | pending | open |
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
