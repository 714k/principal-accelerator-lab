# 015. Frontend API contracts

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 015
- **Level:** Principal Engineer

## What to do

Design versioned schemas for client requests, responses, and errors as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the backend changes an enum while an older client remains active; verify compatibility and display a safe state for unknown values. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
