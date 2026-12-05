# 014. Workflow state and recovery

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 014
- **Level:** Principal Engineer

## What to do

Design checkpoint persistence and task resumption semantics as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a process crashes after executing a tool but before recording the result; resume without repeating effects and preserve a verifiable timeline. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
