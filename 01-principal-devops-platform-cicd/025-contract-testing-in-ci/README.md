# 025. Contract testing in CI

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 025
- **Level:** Principal Engineer

## What to do

Design a registry and execution process for provider-consumer contracts as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a provider removes a field that is still in use; block the change and allow compatible migration between versions. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
