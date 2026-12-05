# 039. LLM latency budgets

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 039
- **Level:** Principal Engineer

## What to do

Design a breakdown of retrieval, model, and tool latency with objectives per path as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a provider's time to first token increases in one region; detect the regional regression and apply a fallback within the agreed budget. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
