# 002. Multi-team golden paths

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 002
- **Level:** Principal Engineer

## What to do

Design versioned templates for services, deployments, and observability as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which one team needs an exception to the template while another remains on an older version; generate two services, detect drift, and migrate one without interrupting the other. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
