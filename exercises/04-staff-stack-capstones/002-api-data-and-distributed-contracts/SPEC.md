# 002. API, data and distributed contracts — acceptance record

**Status:** open. Fill this record with observed evidence; do not copy expected text as a result.

## Required-tool evidence

Record a version and command for software; for a skill such as review or mentoring, link the reviewed artifact and participant feedback. Mark a row done only after inspecting the actual output.

| Tool or skill | Command or reviewed artifact | Observed result / evidence | Status |
| --- | --- | --- | --- |
| HTTP | pending | pending | open |
| REST | pending | pending | open |
| GraphQL | pending | pending | open |
| JSON Schema | pending | pending | open |
| event contracts | pending | pending | open |
| PostgreSQL | pending | pending | open |
| SQL | pending | pending | open |
| Redis | pending | pending | open |
| object storage | pending | pending | open |
| MinIO | pending | pending | open |
| S3 | pending | pending | open |
| queue | pending | pending | open |
| NATS | pending | pending | open |
| RabbitMQ | pending | pending | open |
| search | pending | pending | open |
| OpenSearch | pending | pending | open |
| Elasticsearch | pending | pending | open |
| Docker Compose | pending | pending | open |
| k6 | pending | pending | open |
| load testing | pending | pending | open |
| contract testing | pending | pending | open |
| integration testing | pending | pending | open |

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
- Baseline and expected result: The SQL ledger and API agree on record count; retries create one effect, unauthorized reads return no data, and a failed contract blocks release.
- Injected failure and blast radius: Duplicate and reorder a message, deny object-store access and remove a GraphQL field still used by a consumer.
- Recovery and rollback trigger: Replay from the outbox, rebuild the index and restore a compatible API version without losing or duplicating records.
- Measured budgets and trade-offs: pending.
- Decision, limitations and follow-up: pending.

[Exercise](README.md)
