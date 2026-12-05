# 015. Telemetry cardinality and cost

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 015
- **Level:** Principal Engineer

## What to do

Design per-tenant budgets for time series, retention, and sampling as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- Prometheus and its HTTP API: measure active series, ingestion, and storage growth.
- [OpenTelemetry Collector](https://opentelemetry.io/docs/collector/): filter attributes and configure trace sampling.
- Python and Docker Compose: generate bounded label explosions and run two telemetry producers.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Give each producer a team label and a small fixed resource ceiling. Keep the cardinality experiment bounded by a maximum number of synthetic IDs.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define per-team series, ingestion, retention, and sampling budgets. Record which signals must survive and how shared telemetry costs will be allocated.
2. Capture baseline active series, sample rate, storage growth, Collector resource use, and critical trace coverage for both teams.
3. Add a synthetic request ID metric label to one producer and increase distinct values in bounded stages. Measure growth and demonstrate a budget alert before exhausting the lab.
4. Remove the unbounded label at instrumentation or ingestion, apply per-producer controls, and configure sampling for traces. Verify critical error traces and route-level metrics remain useful.
5. Compare ingestion after the fix; distinguish stopped growth from old series retained until expiry. Detect a forbidden-label reintroduction, test an expiring exception, and roll back processing rules without dropping required signals.

## Evidence to collect

Cardinality generator inputs, per-team series counts, storage/cost estimates, preserved critical signals, and exception results.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a dynamic label multiplies cardinality; limit growth, preserve critical signals, and attribute cost by team. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
