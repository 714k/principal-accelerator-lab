# 035. Data protection in prompts

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 035
- **Level:** Principal Engineer

## What to do

Design classification, minimization, and redaction of data sent to models as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which an input contains secrets and unnecessary personal data; remove or block the data according to policy and check traces and provider-side data handling. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
