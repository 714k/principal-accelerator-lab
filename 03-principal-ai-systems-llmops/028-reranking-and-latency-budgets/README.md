# 028. Reranking and latency budgets

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 028
- **Level:** Principal Engineer

## What to do

Design a reranking stage with limits on candidates, latency, and cost as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the reranker times out during a traffic spike; use a documented fallback and compare quality, latency, and cost. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
