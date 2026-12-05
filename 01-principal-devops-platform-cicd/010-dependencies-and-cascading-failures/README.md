# 010. Dependencies and cascading failures

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 010
- **Level:** Principal Engineer

## What to do

Design a dependency map and isolation, timeout, and retry policies as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a slow database triggers a retry storm; limit concurrency and retries and keep the critical service within its budget. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
