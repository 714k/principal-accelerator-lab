# 045. Backups and verifiable restoration

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 045
- **Level:** Principal Engineer

## What to do

Design a policy for immutable backups and periodic restoration exercises as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a recent backup is corrupted and the primary credentials are compromised; restore from an older isolated backup and verify integrity and RPO. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
