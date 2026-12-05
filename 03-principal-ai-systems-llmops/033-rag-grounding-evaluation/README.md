# 033. RAG grounding evaluation

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 033
- **Level:** Principal Engineer

## What to do

Design a protocol for evaluating claims against retrieved evidence as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the retrieved context is relevant but does not contain the answer; measure supported claims and verify abstention when evidence is insufficient. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
