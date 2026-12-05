# 011. Platform SLIs and SLOs

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 011
- **Level:** Principal Engineer

## What to do

Design a contract for indicators and objectives for consumers and the platform as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Prometheus](https://prometheus.io/docs/prometheus/latest/configuration/recording_rules/) and promtool: calculate and test SLIs and recording rules.
- k6: produce separate critical and noncritical request streams.
- Grafana or exported CSV: inspect per-path objectives and budget consumption.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two services with one critical low-volume route and one high-volume healthy route. Keep metric labels bounded to known service and route names.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define good and eligible events per user journey, latency thresholds, measurement windows, SLO owners, and missing-data behavior. Separate platform guarantees from consumer guarantees.
2. Instrument request counts and latency histograms. Calculate availability and latency SLIs by route, then derive allowed bad events from each target.
3. Create promtool fixtures for healthy traffic, a failed critical route, no traffic, and missing telemetry. Verify division-by-zero and missing-series behavior explicitly.
4. Degrade only the critical route while the bulk route remains healthy. Compare aggregate availability with the route SLI and demonstrate the corresponding budget policy triggers.
5. Restore the route, migrate consumers to a revised SLI definition with an overlap window, and compare both calculations. Detect rule drift and test expiry of an approved temporary objective exception.

## Evidence to collect

SLI definitions, tested recording rules, route-level event counts, aggregate-versus-route comparison, and policy activation evidence.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which aggregate availability hides a degraded critical path; calculate indicators per path and trigger the policy when the budget is consumed. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
