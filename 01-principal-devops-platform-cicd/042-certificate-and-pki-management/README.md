# 042. Certificate and PKI management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 042
- **Level:** Principal Engineer

## What to do

Design automated certificate issuance, renewal, and revocation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which an intermediate certificate authority rotates and a consumer does not update its trust configuration; maintain the coexistence window and detect the lagging consumer. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
