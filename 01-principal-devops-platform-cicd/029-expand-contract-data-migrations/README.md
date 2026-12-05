# 029. Expand-contract data migrations

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 029
- **Level:** Principal Engineer

## What to do

Design a schema migration protocol with coexisting versions as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [PostgreSQL](https://www.postgresql.org/docs/current/ddl-alter.html) and Flyway or explicit versioned SQL: implement schema transitions.
- Docker Compose: run old and new service versions concurrently.
- Python or pytest: perform chunked backfills, checkpoints, and integrity assertions.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create a migration such as splitting one field into two while two consumers remain active. Seed records with stable IDs and known expected transformations.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define expand, backfill, switch, and contract phases with entry/exit criteria, compatibility matrix, maximum lock time, and rollback boundaries.
2. Add nullable columns or a compatible table without removing old fields. Deploy code that can coexist with old readers/writers and define how writes remain consistent.
3. Backfill in bounded idempotent chunks with durable checkpoints. Generate concurrent writes from both versions and record throughput, lock waits, and mismatch counts.
4. Interrupt the backfill and one application rollout. Resume from checkpoints, reconcile writes that raced with the migration, and verify row counts and business invariants.
5. Return application reads to the old representation before contraction and prove availability. Remove the old schema only after all consumers migrate and the rollback window expires; detect schema drift and test an expiring deprecation exception.

## Evidence to collect

Versioned SQL, compatibility matrix, backfill checkpoints, interruption/resume logs, lock metrics, and integrity/rollback assertions.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which old and new instances coexist during an interrupted migration; resume or roll back without downtime and verify integrity before retiring the old schema. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
