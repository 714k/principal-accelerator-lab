# 030. Feature flag governance

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 030
- **Level:** Principal Engineer

## What to do

Design a flag contract with owners, expiration, and safe evaluation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the flag service fails and an obsolete flag alters a critical path; apply safe defaults and detect the expired flag. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
