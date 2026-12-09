# How to build Eval Studio

**Milestone 01 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3301/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Freeze two Support/Sales cohorts, versioned prompts, and recorded outputs; define criteria and thresholds before scoring.
2. **First usable feature.** Implement import, offline execution, and per-cohort comparison with a version and digest manifest.
3. **Tools and tests.** Add automated evaluations and human review for critical cases; show quality, latency, and cost for each candidate.
4. **Failure and recovery.** Introduce a Support regression hidden by the average; block promotion and rerun evaluation with the corrected candidate.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** Frozen input manifest, cohort scores and a rejected then accepted promotion decision.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/01-foundations.md)
