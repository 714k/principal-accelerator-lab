# 016. Backend for frontend

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 016
- **Level:** Principal Engineer

## What to do

Design an aggregation and authentication boundary with latency budgets for clients as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which one of the aggregator's three dependencies responds slowly; return partial data according to the contract and measure latency and errors per dependency. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
