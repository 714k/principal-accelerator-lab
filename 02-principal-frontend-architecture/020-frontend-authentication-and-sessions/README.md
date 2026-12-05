# 020. Frontend authentication and sessions

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 020
- **Level:** Principal Engineer

## What to do

Design a session lifecycle, renewal process, and boundaries between applications as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the token expires during simultaneous navigation in several tabs; coordinate renewal and terminate access when the session is revoked. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
