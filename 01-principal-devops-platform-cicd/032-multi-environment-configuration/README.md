# 032. Multi-environment configuration management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 032
- **Level:** Principal Engineer

## What to do

Design a versioned configuration hierarchy and compatibility validation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a production override removes a required parameter; reject the configuration and restore the last valid version without restarting all services. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
