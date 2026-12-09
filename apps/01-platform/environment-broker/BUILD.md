# How to build Environment Broker

**Milestone 04 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3204/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Define EnvironmentRequest with tenant, quota, and version; create two tenants and an out-of-policy request.
2. **First usable feature.** Implement idempotent preview and apply for a local environment, tracking desired and observed generations.
3. **Tools and tests.** Connect kind/Kubernetes, admission policies, and GitOps; document how to clean up this app’s resources.
4. **Failure and recovery.** Reject cross-tenant access and a stale generation; restore reconciliation for the affected tenant only.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** Two isolated tenants, an actual policy rejection and a drift-to-recovery record.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/04-retrieval-and-isolation.md)
