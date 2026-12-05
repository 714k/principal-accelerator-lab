# 037. Autoscaling and stability

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 037
- **Level:** Principal Engineer

## What to do

Design scaling rules with signals, limits, and protection against oscillation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a queue grows while a downstream dependency is saturated; avoid amplifying saturation and drain the queue within the stated objective. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
