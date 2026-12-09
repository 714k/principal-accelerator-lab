# How to build Delivery Console

**Milestone 03 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3203/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Define Artifact, Digest, Signature, Release, and CanaryDecision; prepare valid and tampered manifests.
2. **First usable feature.** Implement a screen and API to verify artifacts, promote a digest, and record rollback.
3. **Tools and tests.** Connect Docker, SBOM, signing, CI, and canary deployment in a disposable environment; preserve the previous stable digest.
4. **Failure and recovery.** Substitute the signed digest and degrade an SLO window; block promotion and restore the stable digest without rebuilding it.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** Digest, verification result, canary decision and rollback command are reproducible.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/03-data-and-delivery.md)
