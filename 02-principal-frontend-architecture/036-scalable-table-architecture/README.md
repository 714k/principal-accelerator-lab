# 036. Scalable table architecture

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 036
- **Level:** Principal Engineer

## What to do

Design a contract for pagination, sorting, and selection over large datasets as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the data changes while the user pages through it and selects rows; maintain explicit selection semantics and measure interaction with a representative data volume. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
