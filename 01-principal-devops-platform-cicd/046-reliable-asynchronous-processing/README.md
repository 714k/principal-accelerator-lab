# 046. Reliable asynchronous processing

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 046
- **Level:** Principal Engineer

## What to do

Design event contracts, idempotency, and failed-message handling as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a duplicate message arrives out of order and another cannot be processed; prevent duplicate effects and recover the failed message with traceability. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
