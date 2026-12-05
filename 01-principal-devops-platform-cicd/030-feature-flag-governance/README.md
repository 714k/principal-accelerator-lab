# 030. Feature flag governance

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 030
- **Level:** Principal Engineer

## What to do

Design a flag contract with owners, expiration, and safe evaluation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [OpenFeature](https://openfeature.dev/docs/reference/concepts/evaluation-api/): standardize feature evaluation and fallback behavior.
- A local HTTP flag provider and Docker Compose: simulate provider failure for two consumers.
- JSON Schema, pytest, and k6: validate flag metadata, expiry, latency, and safe defaults.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two clients with a critical-path flag and an obsolete flag. Use a controllable local provider adapter so outages and stale data are reproducible.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define flag key, type, owner, purpose, default, expiry, permitted targeting attributes, and removal plan. Agree which cached values remain safe during provider failure.
2. Implement bounded-time evaluation with typed defaults and telemetry for provider state, flag version, and fallback reason. Keep sensitive targeting data out of logs.
3. Capture normal behavior, then stop the provider while one client holds stale configuration. Verify both services use the declared fallback without blocking the critical path.
4. Advance a test clock beyond the obsolete flag expiry. Make the metadata gate detect it and demonstrate removal or an explicitly approved, time-limited extension.
5. Restore the provider, roll out a new flag contract to one client first, and verify safe recovery. Detect configuration drift and rehearse reverting values/provider configuration while measuring user-visible behavior.

## Evidence to collect

Flag registry, expiry fixtures, outage/fallback traces, stale-cache decisions, latency results, and flag-removal plan.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which the flag service fails and an obsolete flag alters a critical path; apply safe defaults and detect the expired flag. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
