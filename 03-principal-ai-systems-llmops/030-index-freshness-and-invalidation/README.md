# 030. Index freshness and invalidation

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 030
- **Level:** Principal Engineer

## What to do

Design an update, deletion, and invalidation policy for indexes and caches as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a source deletes content that remains in the index and cache; stop retrieving the content and measure propagation time. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
