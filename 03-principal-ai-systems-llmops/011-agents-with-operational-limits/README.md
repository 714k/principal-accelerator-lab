# 011. Agents with operational limits

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 011
- **Level:** Principal Engineer

## What to do

Design a contract for agent tools, budgets, and termination conditions as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which an agent enters a loop or requests actions outside its scope; stop it within budget and reject the unauthorized action. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
