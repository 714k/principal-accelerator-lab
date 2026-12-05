# 033. Offline design and synchronization

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 033
- **Level:** Principal Engineer

## What to do

Design a model for local data, expiration, and conflict resolution as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which two devices edit a resource offline and reconnect in different orders; resolve or surface the conflict without silent data loss. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
