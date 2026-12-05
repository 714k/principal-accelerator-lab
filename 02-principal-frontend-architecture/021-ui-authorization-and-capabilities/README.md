# 021. UI authorization and capabilities

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 021
- **Level:** Principal Engineer

## What to do

Design a contract for capabilities and UI states consistent with the server as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a permission is revoked while a screen is open; hide or disable the action and verify that the server rejects the operation. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
