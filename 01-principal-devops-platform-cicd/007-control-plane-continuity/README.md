# 007. Control plane continuity

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 007
- **Level:** Principal Engineer

## What to do

Design separation between the control plane and data plane with safe degradation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the deployment manager stops responding during a deployment; maintain existing traffic and resume or roll back without leaving a partial configuration. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
