# How to build Partner API Hub

**Milestone 02 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3102/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Write OpenAPI, a GraphQL schema, and a .proto file for a Partner entity; pin two consumer versions in separate fixtures.
2. **First usable feature.** Implement REST, GraphQL, and gRPC adapters that share internal business rules, with partner authorization and a local console for calls.
3. **Tools and tests.** Run both consumers’ contracts and document which field changes each protocol accepts before publishing a version.
4. **Failure and recovery.** Break a consumed field and try an unauthorized request; correct the contract and rerun both fixtures.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** Two passing partner fixtures, a failing compatibility gate and an authorized recovery.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/02-contracts-and-control.md)
