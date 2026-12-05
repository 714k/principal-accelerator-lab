# 034. Container runtime security

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 034
- **Level:** Principal Engineer

## What to do

Design permission, filesystem, and runtime isolation profiles as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a container tries to escalate privileges or write to a protected path; block both actions and record evidence without affecting authorized workloads. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
