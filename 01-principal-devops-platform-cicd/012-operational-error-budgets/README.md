# 012. Operational error budgets

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 012
- **Level:** Principal Engineer

## What to do

Design a release policy tied to error budget consumption as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a service exhausts its budget before a high-priority release; block or authorize the release through an audited exception and verify its expiration. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
