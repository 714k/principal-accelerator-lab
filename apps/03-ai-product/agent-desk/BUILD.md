# How to build Agent Desk

**Milestone 02 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3302/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Define Task, ToolCall, Approval, and time/cost limits; create actors with different permissions and recorded tools.
2. **First usable feature.** Implement a bounded workflow that exposes an MCP tool and pauses a sensitive action until approval arrives.
3. **Tools and tests.** Log calls, identity, arguments, decisions, and effects; test cancellation, retries, and idempotency.
4. **Failure and recovery.** Request an extra privilege from the model and use an expired approval; deny both and complete a new authorized task.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** Trace, approval record and tool audit show no unauthorized effect.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/02-contracts-and-control.md)
