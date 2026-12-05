# 022. MCP tool observability

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 022
- **Level:** Principal Engineer

## What to do

Design MCP call tracing with latency, errors, and sensitive data redaction as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a tool fails intermittently and returns private information in the error; correlate the failure and verify that logs do not contain the private data. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
