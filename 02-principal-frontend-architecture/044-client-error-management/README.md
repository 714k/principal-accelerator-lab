# 044. Client error management

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 044
- **Level:** Principal Engineer

## What to do

Design an error taxonomy, correlation strategy, and limits on sensitive information as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a repeated exception floods telemetry and contains personal data; group and rate-limit events, remove sensitive data, and preserve useful diagnostics. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
