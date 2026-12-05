# 003. Shell-module contracts

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 003
- **Level:** Principal Engineer

## What to do

Design versioned navigation, identity, and event APIs between the shell and modules as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which an older module receives an event with a new field; validate compatibility and reject incompatible changes before deployment. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
