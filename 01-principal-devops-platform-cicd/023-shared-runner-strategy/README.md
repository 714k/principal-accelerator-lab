# 023. Shared runner strategy

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 023
- **Level:** Principal Engineer

## What to do

Design isolation, quotas, and cleanup for runners shared by multiple teams as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which an untrusted job tries to read another job's data and monopolizes capacity; prevent cross-job access and demonstrate fair allocation and cleanup between jobs. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
