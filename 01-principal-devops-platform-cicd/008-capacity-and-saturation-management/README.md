# 008. Capacity and saturation management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 008
- **Level:** Principal Engineer

## What to do

Design a shared capacity model, reservations, and per-service limits as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- Docker Compose and PostgreSQL: model two services competing for a bounded shared pool.
- [k6](https://grafana.com/docs/k6/latest/): generate correlated load with separate critical and best-effort scenarios.
- Prometheus: collect concurrency, queue depth, errors, latency, and saturation signals.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two consumers of one dependency with configurable connection and worker limits. Label traffic by service and priority.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Increase each service load separately to estimate throughput and the saturation knee. Record service time, pool occupancy, p95 latency, and approximate resource cost.
2. Allocate shared capacity into reservations, bounded burst capacity, and per-service concurrency limits. Set an early-warning threshold below the observed SLO failure point.
3. Run simultaneous spikes against both services until the shared dependency saturates. Record whether warning time permits intervention before critical traffic breaches its SLO.
4. Enable priority admission, bounded queues, and load shedding. Repeat the identical load and compare critical success rate with rejected best-effort traffic and queue growth.
5. Reduce load and verify queues drain without a second overload. Change reservations gradually, detect out-of-policy limits, test an expiring burst exception, and restore the baseline configuration.

## Evidence to collect

Load profiles, capacity curve, reservation policy, alert lead time, per-priority measurements, and drain results.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a correlated traffic spike exhausts a shared dependency; detect saturation before an SLO breach and contain load using priorities. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
