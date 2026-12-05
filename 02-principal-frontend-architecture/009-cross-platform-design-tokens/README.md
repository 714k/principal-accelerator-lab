# 009. Cross-platform design tokens

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 009
- **Level:** Principal Engineer

## What to do

Design a contract for semantic tokens and their transformation for the web and other platforms as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a token changes meaning and leaves stale references; detect the incompatible change and migrate consumers while preserving visual equivalence. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
