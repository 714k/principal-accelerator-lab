# 024. RAG ingestion design

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 024
- **Level:** Principal Engineer

## What to do

Design a versioned pipeline for acquisition, cleaning, chunking, and provenance as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a source changes format and produces empty or duplicate chunks; reject or isolate invalid documents and trace each chunk to its source. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
