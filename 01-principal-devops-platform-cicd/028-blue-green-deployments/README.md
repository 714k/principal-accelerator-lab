# 028. Blue-green deployments

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 028
- **Level:** Principal Engineer

## What to do

Design a two-environment strategy with traffic switching and state compatibility as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Argo Rollouts blue/green](https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/) and kind: manage active and preview services.
- PostgreSQL and a migration tool such as Flyway: apply additive schema changes.
- k6 and SQL assertions: track requests, writes, and integrity across traffic switches.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create blue and green releases for two consumers sharing a test database. Keep blue replicas available throughout the measured rollback window.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define traffic-switch conditions, rollback deadline, database compatibility guarantees, and session/connection behavior. Capture blue baseline and a unique-ID write ledger.
2. Apply an additive schema expansion that blue and green both understand. Run compatibility checks for both application versions against the expanded schema.
3. Deploy green behind the preview service, verify readiness and data access, then switch active traffic while continuing reads and writes.
4. Make green fail after the switch. Return active traffic to blue without undoing committed database changes; compare acknowledged IDs with database records and verify old code can read new writes.
5. Recover green, repeat the switch, and postpone destructive schema cleanup until the rollback window closes. Detect routing drift, test an expiring change exception, and measure double-capacity cost and recovery time.

## Evidence to collect

Blue/green manifests, compatibility checks, write ledger, switch timeline, rollback integrity results, and temporary capacity cost.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which the new environment fails after receiving traffic and the database has already changed; switch traffic back without data loss and demonstrate compatibility with the previous schema. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
