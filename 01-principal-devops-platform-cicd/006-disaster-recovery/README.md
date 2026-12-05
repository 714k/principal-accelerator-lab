# 006. Disaster recovery

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 006
- **Level:** Principal Engineer

## What to do

Design a recovery plan covering dependencies, restoration, and startup order as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [kind](https://kind.sigs.k8s.io/docs/user/quick-start/) and kubectl: represent primary and isolated recovery environments.
- PostgreSQL tools and restic: create database-consistent exports and encrypted backups.
- Python and curl: orchestrate recovery checks and compare restored application records.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create a primary lab and an empty recovery lab. Keep the recovery runbook, backup access, and bootstrap credentials independent of the primary cluster.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Inventory two services, data stores, DNS/routing, identity, and deployment dependencies. Define startup order, RTO/RPO, recovery owners, and integrity assertions.
2. Produce a database-consistent backup and save infrastructure definitions and non-secret configuration. Verify recovery credentials can read backups without contacting the primary identity path.
3. Write a restore sequence that rebuilds identity prerequisites, storage, databases, services, and traffic routing. Record versions and checksums for every required input.
4. Make the primary API and its normal credentials unavailable in the lab. Start the recovery clock and restore only from the independent inputs into the empty environment.
5. Check record counts, business invariants, latest recovered write, and both consumers before routing traffic. Rehearse a controlled return, detect stale recovery configuration, and exercise expiry of a break-glass access exception.

## Evidence to collect

Dependency inventory, backup manifest, independent-access checks, restore transcript, integrity assertions, and measured RTO/RPO.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which the primary control plane and its credentials become unavailable; restore in an isolated environment and measure RTO, RPO, and data integrity. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
