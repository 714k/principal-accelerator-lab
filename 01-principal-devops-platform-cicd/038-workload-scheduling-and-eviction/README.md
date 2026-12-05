# 038. Workload scheduling and eviction

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 038
- **Level:** Principal Engineer

## What to do

Design per-service priorities, reservations, and disruption budgets as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a capacity reduction coincides with node maintenance; preserve critical workloads and verify that evictions respect the budget. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
