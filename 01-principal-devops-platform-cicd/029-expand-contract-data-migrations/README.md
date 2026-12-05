# 029. Expand-contract data migrations

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 029
- **Level:** Principal Engineer

## What to do

Design a schema migration protocol with coexisting versions as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which old and new instances coexist during an interrupted migration; resume or roll back without downtime and verify integrity before retiring the old schema. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
