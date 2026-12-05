# 031. Answer citations and provenance

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 031
- **Level:** Principal Engineer

## What to do

Design a citation contract tied to chunks and source versions as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which an answer cites a chunk that does not support its claim; detect the incorrect citation and abstain or flag the unsupported claim. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
