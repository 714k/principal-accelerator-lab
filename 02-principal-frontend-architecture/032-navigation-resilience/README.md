# 032. Navigation resilience

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 032
- **Level:** Principal Engineer

## What to do

Design error boundaries, partial states, and recovery per route as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a view fails after navigation while the user has unsaved changes; isolate the failure and recover navigation and changes according to the contract. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
