# 008. RAG, agents and AI security — acceptance record

**Status:** open. Fill this record with observed evidence; do not copy expected text as a result.

## Required-tool evidence

Record a version and command for software; for a skill such as review or mentoring, link the reviewed artifact and participant feedback. Mark a row done only after inspecting the actual output.

| Tool or skill | Command or reviewed artifact | Observed result / evidence | Status |
| --- | --- | --- | --- |
| PostgreSQL full-text search | pending | pending | open |
| pgvector | pending | pending | open |
| Redis | pending | pending | open |
| embedding models | pending | pending | open |
| chunking | pending | pending | open |
| reranking | pending | pending | open |
| ACL | pending | pending | open |
| citations | pending | pending | open |
| MCP SDK | pending | pending | open |
| JSON-RPC | pending | pending | open |
| OWASP LLM Top 10 | pending | pending | open |
| prompt injection testing | pending | pending | open |
| human approval | pending | pending | open |
| PII redaction | pending | pending | open |
| tool authorization | pending | pending | open |

## Acceptance matrix

| Criterion | Command and observed result | Evidence | Status |
| --- | --- | --- | --- |
| Every required tool was exercised at its stated boundary; versions recorded. | pending | pending | open |
| Build tasks run from a fresh checkout with documented setup. | pending | pending | open |
| Injected failure is detected without crossing an ownership, security or data boundary. | pending | pending | open |
| Recovery passes the same workload and retains compatible consumer behavior. | pending | pending | open |
| Numeric correctness, latency, error and cost budgets have units and observation windows. | pending | pending | open |
| Owners, alternatives, rollout, rollback and residual risks are reviewed. | pending | pending | open |

## Decision log

- Environment and tool versions: pending.
- Date, participants and owners: pending.
- Inputs, commands and observation windows: pending.
- Baseline and expected result: No unauthorized source reaches an answer, citations match claims, and untrusted content causes zero unauthorized tool effects.
- Injected failure and blast radius: Revoke a source between retrieval and display, inject a forged tool permission and replay an approval with changed arguments.
- Recovery and rollback trigger: Invalidate derived cache entries, reauthorize final use and reject the forged or replayed action while preserving legitimate reads.
- Measured budgets and trade-offs: pending.
- Decision, limitations and follow-up: pending.

[Exercise](README.md)
