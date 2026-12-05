# 017. Infrastructure state management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 017
- **Level:** Principal Engineer

## What to do

Design a storage, locking, and recovery strategy for shared state as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which two automation processes try to modify the same resource and one fails midway; prevent concurrent writes and recover state without destroying existing resources. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
