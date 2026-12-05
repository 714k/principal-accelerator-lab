# 037. Autoscaling and stability

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 037
- **Level:** Principal Engineer

## What to do

Design scaling rules with signals, limits, and protection against oscillation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [KEDA](https://keda.sh/docs/latest/concepts/scaling-deployments/), kind, and kubectl: scale queue consumers with bounded replica counts.
- RabbitMQ and a rate-limited downstream service: reproduce queue growth under saturation.
- Prometheus and a load producer: measure queue age, in-flight work, replica count, and downstream capacity.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two consumer groups sharing one constrained downstream. Instrument actual completion rate and downstream saturation, not only queue length.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Measure sustainable downstream throughput and derive total allowed concurrency. Define maximum queue age, drain objective, replica caps, stabilization windows, and missing-metric behavior.
2. Configure queue-driven scaling and per-worker concurrency so the maximum combined load cannot exceed the downstream allocation. Keep one clear owner for replica control.
3. Capture baseline queue age and completion rate, then increase arrivals while reducing downstream capacity. Observe what unrestricted scaling would do using a bounded comparison run.
4. Apply capped scaling, backpressure, and admission control. Verify replica growth does not amplify downstream errors and that both consumers retain their allocation.
5. Restore downstream capacity or reduce arrivals below service capacity and measure drain time. Detect a manual cap override, test an expiring burst exception, and restore the prior scaling policy without oscillation.

## Evidence to collect

Capacity model, scaling configuration, arrival/completion rates, replica timeline, downstream errors, and measured queue drain time.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a queue grows while a downstream dependency is saturated; avoid amplifying saturation and drain the queue within the stated objective. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
