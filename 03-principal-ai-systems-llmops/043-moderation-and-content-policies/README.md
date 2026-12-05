# 043. Moderation and content policies

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 043
- **Level:** Principal Engineer

## What to do

Design classification layers and versioned policies for inputs and outputs as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a partial streaming response violates a policy after several chunks; interrupt according to policy, record the decision, and evaluate false positives by cohort. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
