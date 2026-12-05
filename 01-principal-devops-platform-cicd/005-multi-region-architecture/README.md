# 005. Multi-region architecture

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 005
- **Level:** Principal Engineer

## What to do

Design an active topology and failover strategy with explicit consistency guarantees as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a region becomes isolated with writes in flight; fail over, measure RTO and RPO, and reconcile without exceeding the agreed data loss budget. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
