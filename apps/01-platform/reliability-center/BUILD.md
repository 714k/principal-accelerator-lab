# How to build Reliability Center

**Milestone 02 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3202/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Define request events, routes, owners, windows, and SLOs; set distinct thresholds for Checkout and Billing.
2. **First usable feature.** Implement per-route SLI and error budget calculations, plus an alert view and incident timeline.
3. **Tools and tests.** Integrate OpenTelemetry, Prometheus, Grafana, and Alertmanager with real data or a controlled local emitter.
4. **Failure and recovery.** Make one low-traffic route fail; show that the alert and gate detect it even when aggregate availability looks healthy.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** Per-route gate blocks an unsafe release and records the alert, mitigation and recovery windows.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/02-contracts-and-control.md)
