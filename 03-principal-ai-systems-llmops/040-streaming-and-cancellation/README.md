# 040. Streaming and cancellation

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 040
- **Level:** Principal Engineer

## What to do

Design a contract for partial events, cancellation, and final state in streaming responses as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the connection drops after partial text is emitted and before a tool completes; mark the result as incomplete, cancel work where safe, and avoid duplicate effects. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
