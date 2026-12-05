# 006. Disaster recovery

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 006
- **Level:** Principal Engineer

## What to do

Design a recovery plan covering dependencies, restoration, and startup order as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the primary control plane and its credentials become unavailable; restore in an isolated environment and measure RTO, RPO, and data integrity. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
