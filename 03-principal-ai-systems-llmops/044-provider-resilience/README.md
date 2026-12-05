# 044. Provider resilience

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 044
- **Level:** Principal Engineer

## What to do

Design routing and degradation across providers with compatibility and privacy constraints as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the primary provider exhausts its quota and the alternative lacks a capability; apply a permitted fallback or degrade explicitly and measure the impact on quality. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
