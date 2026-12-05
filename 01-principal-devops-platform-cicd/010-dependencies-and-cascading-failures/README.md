# 010. Dependencies and cascading failures

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 010
- **Level:** Principal Engineer

## What to do

Design a dependency map and isolation, timeout, and retry policies as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- Docker Compose, PostgreSQL, and [Toxiproxy](https://github.com/Shopify/toxiproxy): reproduce a slow shared database.
- k6: drive two services through identical healthy and degraded traffic profiles.
- OpenTelemetry and Prometheus: count end-to-end requests, dependency attempts, concurrency, and timeouts.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Run a critical service and a best-effort service against the same database. Make retry counts, deadlines, and pool sizes configurable.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Map the call graph and allocate one end-to-end deadline across connection, query, and retry time. Define maximum attempts and concurrency per consumer.
2. Capture a baseline, then inject database latency with the original retry policy. Calculate dependency attempts per original request and observe pool exhaustion.
3. Add bounded connection pools, separate concurrency bulkheads, deadline propagation, and exponential backoff with jitter. Retry only safe operations within the remaining deadline.
4. Repeat the fault at the same request rate. Verify the critical service remains within its target and that rejected best-effort work cannot occupy its reservation.
5. Remove latency and measure recovery without a retry surge. Roll out policy changes one consumer at a time, detect an unauthorized retry override, and demonstrate exception expiry and rollback.

## Evidence to collect

Dependency graph, deadline allocation, attempt amplification ratio, pool metrics, and critical-service recovery comparison.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a slow database triggers a retry storm; limit concurrency and retries and keep the critical service within its budget. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
