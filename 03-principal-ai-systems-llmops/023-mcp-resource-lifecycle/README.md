# 023. MCP resource lifecycle

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 023
- **Level:** Principal Engineer

## What to do

Design a contract for resources, subscriptions, expiration, and recovery for MCP clients as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a resource changes while a client misses a notification; detect the stale version and resynchronize without losing authorization. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
