# Principal Accelerator Lab

150 practical exercises to develop **Principal Engineer** judgment in shared platforms and systems. Each area contains exactly 50 exercises and restarts its numbering from `001` to `050`; the full identifier combines the area and exercise number.

## Areas

1. [Principal Systems, Cloud Platform, Containers & CI/CD](01-principal-devops-platform-cicd/) — `001`–`050`.
2. [Principal Frontend Platform, Contracts, Design Systems & Performance](02-principal-frontend-architecture/) — `001`–`050`.
3. [Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX](03-principal-ai-systems-llmops/) — `001`–`050`.

## Approach

Each exercise requires designing for multiple teams or services: versioned contracts and standards, guardrails, security, and governance; SLIs/SLOs and error, latency, and cost budgets; zero-downtime migrations and contingency plans or rollback. Exercises examine drift, cascading failures, and explicit trade-offs. The goal is to produce reproducible evidence and well-founded decisions, rather than complete applications.

## Workflow

1. Choose an area and exercise; read its `README.md` and `SPEC.md`.
2. Define the scope, metrics, and thresholds before building a simulation, prototype, or contract test proportionate to the risk.
3. Run normal and failure scenarios, verify migration and recovery, and document results and decisions in the exercise's ADR log.
4. Update the corresponding row in [TRACKER.csv](TRACKER.csv): use `pending`, `in_progress`, or `done` in `status` and a verifiable path or reference in `evidence`. Mark an exercise as `done` only when its criteria are met and evidence is available.

Rows are identified by `area` and `number`; `path` points to the exercise's actual directory. Evidence fields start empty.
