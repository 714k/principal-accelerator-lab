# 013. Federated observability

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 013
- **Level:** Principal Engineer

## What to do

Design a standard for traces, metrics, and logs with cross-team correlation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [OpenTelemetry](https://opentelemetry.io/docs/collector/): propagate context and process telemetry centrally.
- Docker Compose, Prometheus, and Jaeger: run three services with metrics and traces.
- k6 and structured JSON logs: generate requests and compare cross-service correlation.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create a three-service request chain owned by at least two teams. Add service name, environment, contract version, trace ID, and span ID to the telemetry contract.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Instrument inbound and outbound calls with W3C trace context. Emit structured logs with trace identifiers and route-level metrics without request IDs as metric labels.
2. Send known requests through the full chain and verify all three spans share one trace, with logs linked to the appropriate spans. Record telemetry volume and overhead.
3. Disable outbound context propagation in the middle service. Detect incomplete traces by comparing expected service hops with observed spans and linked logs.
4. Repair propagation and repeat the same requests. Configure redaction and bounded attributes in the Collector, checking that critical correlation fields survive processing.
5. Migrate one service instrumentation version while the others remain unchanged. Detect telemetry-schema drift, expire a narrowly scoped attribute exception, and restore the previous Collector configuration if correlation regresses.

## Evidence to collect

Telemetry schema, complete and broken trace examples, correlated logs, propagation checks, and volume/latency comparison.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a request crosses three services with a missing identifier; detect the break in traceability and correlate a complete request. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
