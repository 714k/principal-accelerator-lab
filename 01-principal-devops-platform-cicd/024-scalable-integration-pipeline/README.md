# 024. Scalable integration pipeline

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 024
- **Level:** Principal Engineer

## What to do

Design a parameterized pipeline with caching, parallelism, and mandatory controls as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a shared library change affects services that were not modified; select tests for dependent services and reject promotion when incompatibility is detected. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
