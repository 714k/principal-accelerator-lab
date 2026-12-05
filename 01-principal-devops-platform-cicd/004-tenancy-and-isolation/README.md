# 004. Tenancy and isolation model

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 004
- **Level:** Principal Engineer

## What to do

Design identity, network, compute, and cost boundaries per tenant as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a tenant exhausts its quota and sends traffic to another tenant; demonstrate isolation, effective limits, and recovery of the affected tenant. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
