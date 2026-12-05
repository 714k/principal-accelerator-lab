# 037. Secure semantic caching

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 037
- **Level:** Principal Engineer

## What to do

Design cache keys and boundaries for similarity, identity, permissions, and freshness as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which similar queries from users with different permissions produce different answers; prevent reuse across scopes and measure cache hit rate and errors. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
