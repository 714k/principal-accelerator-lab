# 034. Distributed forms

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 034
- **Level:** Principal Engineer

## What to do

Design contracts for validation, partial persistence, and errors in forms owned by multiple teams as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a server validation response arrives after the user has changed the field; discard stale responses and preserve accessibility and form state. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
