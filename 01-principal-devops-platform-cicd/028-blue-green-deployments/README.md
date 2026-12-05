# 028. Blue-green deployments

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 028
- **Level:** Principal Engineer

## What to do

Design a two-environment strategy with traffic switching and state compatibility as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the new environment fails after receiving traffic and the database has already changed; switch traffic back without data loss and demonstrate compatibility with the previous schema. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
