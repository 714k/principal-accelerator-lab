# 040. Service mesh and resilience boundaries

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 040
- **Level:** Principal Engineer

## What to do

Design traffic, identity, and timeout policies between services as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which mesh retries and client retries multiply during an outage; limit total attempts and verify the impact on latency and load. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
