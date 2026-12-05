# 019. Federated workload identity

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 019
- **Level:** Principal Engineer

## What to do

Design contracts for ephemeral identity between services and providers as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a token expires during an operation and another is reused outside its intended audience; renew without interruption and reject tokens with the wrong audience. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
