# How to build Support Copilot

**Milestone 04 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3304/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Define Question, EvidenceSpan, Answer, and Abstention; prepare questions with sufficient, missing, and contradictory evidence.
2. **First usable feature.** Implement answers with verifiable citations, abstention, and escalation; use a recorded provider before connecting a live one.
3. **Tools and tests.** Measure grounding, latency, and tokens per cohort; verify that every tool call respects permissions.
4. **Failure and recovery.** Inject an unsupported answer, stale citation, and prompt injection; block unsafe output and recover with a grounded answer or abstention.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** Citation and grounding checks pass with no unauthorized tool call.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/04-retrieval-and-isolation.md)
