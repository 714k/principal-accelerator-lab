# 003. Platform contracts and APIs

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 003
- **Level:** Principal Engineer

## What to do

Design versioned contracts for provisioning, quotas, and responsibilities as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a version removes a field used by a consumer; reject the incompatible change and migrate consumers with temporary compatibility. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
