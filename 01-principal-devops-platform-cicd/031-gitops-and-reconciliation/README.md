# 031. GitOps and reconciliation

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 031
- **Level:** Principal Engineer

## What to do

Design a declarative workflow with promotion, reconciliation, and drift control as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which an operator modifies production outside the repository and the controller loses connectivity; detect drift, preserve evidence, and reconcile according to the agreed policy. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
