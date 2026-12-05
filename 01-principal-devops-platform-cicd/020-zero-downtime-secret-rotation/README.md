# 020. Zero-downtime secret rotation

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 020
- **Level:** Principal Engineer

## What to do

Design a rotation protocol with coexistence and progressive revocation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a consumer keeps using previous credentials during rotation; maintain service during the transition window and detect and revoke the lagging consumer's credentials. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
