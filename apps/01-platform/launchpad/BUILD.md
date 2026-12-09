# How to build Launchpad

**Milestone 01 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3201/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Define ServiceRequest, Owner, and TemplateVersion; register two teams and v1/v2 contracts in the app’s own fixtures.
2. **First usable feature.** Implement a catalog and manifest generation with preview, explicit apply, and drift detection.
3. **Tools and tests.** Add Backstage and a reproducible template; document who owns each field and the provisioning command.
4. **Failure and recovery.** Reject an unknown owner and a manual change to a managed field; correct the input and provision without affecting the other team.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** Two independent service records, drift detection and a repeatable self-service command.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/01-foundations.md)
