# 044. Storage optimization

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 044
- **Level:** Principal Engineer

## What to do

Design a policy for storage classes, retention, and lifecycle based on criticality as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [SeaweedFS](https://github.com/seaweedfs/seaweedfs) or a local filesystem/object-store model: represent hot and cold storage tiers.
- Toxiproxy and a Python data client: model slower access and generate checksummed objects.
- CSV cost fixtures and latency measurements: compare lifecycle policies without cloud billing.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two datasets with different criticality and retention requirements. Model cold-tier latency and prices explicitly; simulated values are not provider benchmarks.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define data owner, classification, access-latency SLO, retention, recovery expectations, and cost per stored/accessed unit. Record a hot-tier baseline for both consumers.
2. Implement a versioned lifecycle classifier and a copy-verify-switch migration. Keep the source until checksums and all active references are verified.
3. Misclassify the critical dataset into the cold tier, then run its normal access profile. Measure p95 latency, failures, and storage/retrieval cost against baseline.
4. Detect the policy regression and rehydrate to the hot tier. Compare object count and checksums, switch references only after validation, and measure recovery time.
5. Roll out a corrected classifier to one consumer first. Detect classification drift, test an expiring retention/tier exception, and restore prior mapping without prematurely deleting either copy.

## Evidence to collect

Classification/lifecycle policy, object inventory and hashes, tier latency/cost comparison, and verified rehydration results.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a low-cost policy increases latency for critical data; measure latency and cost and reverse the classification without losing data. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
