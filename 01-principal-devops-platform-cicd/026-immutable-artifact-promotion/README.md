# 026. Immutable artifact promotion

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 026
- **Level:** Principal Engineer

## What to do

Design a workflow for promoting the same artifact across environments with supporting evidence as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which an environment tries to rebuild the artifact or alter its configuration; verify the digest and provenance and prevent inconsistent promotion. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
