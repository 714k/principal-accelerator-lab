# 019. Shared state between modules

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 019
- **Level:** Principal Engineer

## What to do

Design a minimal state and event protocol between UI domains as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a module restarts after missing events; reconstruct consistent state without coupling internal implementations. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
