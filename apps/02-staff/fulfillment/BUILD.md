# How to build Fulfillment

**Milestone 05 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3105/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Define OrderCreatedV1, Shipment, and ProcessingRecord; prepare one hundred events with duplicates and one invalid event.
2. **First usable feature.** Implement a worker, transactional inbox and outbox, and a view of backlog and shipment status.
3. **Tools and tests.** Add a queue and failed-message recovery path; record idempotency, latency, and queue length.
4. **Failure and recovery.** Stop the worker after commit but before acknowledgement; restart, replay the message, and verify one shipment per event.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** At least 100 events processed with one business effect per event and a documented recovery timeline.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/05-recovery-and-governance.md)
