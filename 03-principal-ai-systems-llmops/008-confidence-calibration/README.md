# 008. Confidence calibration

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 008
- **Level:** Principal Engineer

## What to do

Design a policy for confidence, abstention, and empirical measurement per task as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the system expresses high confidence in incorrect answers; measure calibration on labeled data and verify abstention below the threshold. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
