# 045. Generated code execution security

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 045
- **Level:** Principal Engineer

## What to do

Design a sandbox with permissions, resource limits, and controlled output for generated code as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the code tries to access the network, secrets, and unlimited resources; block access and stop execution when measured limits are reached. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
