# 041. Structured outputs and validation

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 041
- **Level:** Principal Engineer

## What to do

Design versioned schemas and semantic validation for generated outputs as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which an output is valid JSON but contains a nonexistent identifier; reject or repair it with a bounded number of attempts and preserve evidence of the error. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
