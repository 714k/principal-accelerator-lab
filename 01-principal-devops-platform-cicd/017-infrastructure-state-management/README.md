# 017. Infrastructure state management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 017
- **Level:** Principal Engineer

## What to do

Design a storage, locking, and recovery strategy for shared state as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [OpenTofu PostgreSQL backend](https://opentofu.org/docs/language/settings/backends/pg/): keep shared state with supported locking.
- Docker Compose and PostgreSQL tools: run and back up the backend locally.
- kind and kubectl: inspect the real resources represented in state.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Use two working directories targeting the same lab backend and state key. Create a second state boundary to demonstrate isolation between unrelated teams.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define state ownership, backend authentication, backup schedule, lock behavior, recovery permissions, and resource identifiers needed for reconciliation.
2. Provision a small namespace/workload and back up its state and backend. Configure a deliberately slow operation so two apply attempts overlap predictably.
3. Start both automation runs against the same state. Verify the second waits or fails to acquire the lock; confirm unrelated state can still progress.
4. Interrupt the first run after a resource is created. Inspect process status, backend lock, state contents, and live resources before choosing recovery actions.
5. Recover using a verified backend snapshot or resource import followed by a fresh plan, preserving existing resources. Release an abandoned lock only after proving no writer remains; test expiring recovery access and demonstrate a no-destruction reconciliation.

## Evidence to collect

Backend configuration, concurrent-run timestamps, lock evidence, state backups, live-resource inventory, and recovery plan.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which two automation processes try to modify the same resource and one fails midway; prevent concurrent writes and recover state without destroying existing resources. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
