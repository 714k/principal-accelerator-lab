# 035. Kubernetes cluster design

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 035
- **Level:** Principal Engineer

## What to do

Design a cluster topology and boundaries based on isolation, capacity, and operations as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a node failure coincides with a deployment involving multiple teams; keep critical replicas available and demonstrate distribution and recovery. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
