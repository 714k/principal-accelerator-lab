# 018. Client cache strategy

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 018
- **Level:** Principal Engineer

## What to do

Design an invalidation, key, and privacy policy for shared data as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which two tabs modify the same resource and one retains stale data; detect or reconcile the conflict and avoid displaying data from another session. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
