# 009. Resilience engineering

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 009
- **Level:** Principal Engineer

## What to do

Design a failure experiment program with hypotheses and impact limits as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Toxiproxy](https://github.com/Shopify/toxiproxy): inject bounded latency into a dependency connection.
- Docker Compose and k6: run two consumers and reproducible traffic.
- Python and Prometheus: implement an experiment watchdog and collect abort/recovery metrics.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Put a proxy between two lab consumers and a shared dependency. Keep the experiment controller on a path independent of the injected fault.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Write a hypothesis stating which user metric should remain stable, the expected degradation boundary, and maximum experiment duration. Define explicit automatic abort thresholds.
2. Capture a healthy baseline and create an experiment descriptor containing targets, latency increments, hold periods, owner, and cleanup actions.
3. Implement a watchdog that reads user-facing metrics and removes all injected faults when a threshold or deadline is reached. Verify cleanup also runs if the experiment process exits.
4. Increase dependency latency in stages under constant traffic. Record timeout rates, request latency, and effects on each consumer; deliberately trigger the abort threshold.
5. Confirm the watchdog removes the fault and both consumers recover. Repeat with a mitigation, compare results, and test drift detection and expiry for a temporary experiment-scope exception.

## Evidence to collect

Experiment descriptor, baseline, timestamped fault events, automatic abort proof, cleanup checks, and hypothesis assessment.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a regional dependency becomes progressively slower; run the experiment with automatic aborts and demonstrate recovery. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
