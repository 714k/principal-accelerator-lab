# 013. Federated observability — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/013`

**Initial status:** pending

Validate Checkout→Pricing→Billing span relationships and detect missing propagation, absent parents and cycles.

Assign platform and consumer owners, identify trusted inputs and describe the failure boundary. Consult the [original design specification](../../../python/01-principal-devops-platform-cicd/013-federated-observability/SPEC.md) for the wider architecture questions. The TypeScript implementation tasks below are required for this variant.

## 2. Required implementation work

1. Instrument a real asynchronous local call chain using AsyncLocalStorage and propagate a trace across an HTTP boundary.
2. Emit allowlisted span metadata and demonstrate that no payload or credential enters logs.

Document contract compatibility, drift detection and a guarded migration or policy change. Record any exception with owner, approver, reason and expiry; no model response, request payload or unavailable policy service may silently grant an exception.

## 3. Platform tool practicum

**Progression:** Intermediate. **Tools:** OpenTelemetry Collector, Jaeger and Loki; Elasticsearch and Kibana (ELK); Grafana Tempo. Complete the [README practicum](README.md) with actual tool versions, commands, successful output, injected failure, recovery and one design trade-off. This requirement stays open until the integration is exercised.

## 4. Verification and acceptance

| Criterion | Command / implementation | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Additional tool coverage: Export the same OpenTelemetry trace to Tempo and compare the failing request span with Jaeger before declaring the incident boundary. Record command, failure and recovery evidence. | pending | pending | open |
| Additional tool coverage: Repeat the failing-request trace search in Elasticsearch/Kibana and compare it with Loki: confirm both identify the same broken downstream boundary. Record command, failure and recovery evidence. | pending | pending | open |
| Platform tool practicum: Correlate one request across traces and logs, cut a downstream service, and verify missing spans and error logs identify the failed boundary. Record success, failure and recovery with commands and tool versions. | pending | pending | open |
| Every named fixture in `fixtures.ts` produces its documented output or rejection; input objects remain unchanged. | `npm test -- 013` | pending | open |
| Instrument a real asynchronous local call chain using AsyncLocalStorage and propagate a trace across an HTTP boundary. | pending | pending | open |
| Emit allowlisted span metadata and demonstrate that no payload or credential enters logs. | pending | pending | open |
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
