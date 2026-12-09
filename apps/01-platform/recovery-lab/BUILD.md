# How to build Recovery Lab

**Milestone 05 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3205/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Define BackupManifest, Snapshot, RecoveryRun, and RTO/RPO budgets before starting the exercise.
2. **First usable feature.** Implement an interface to create backups, verify manifests, simulate primary loss, and restore independently.
3. **Tools and tests.** Use disposable storage and databases; record commands, checksums, time windows, and owners in an incident record.
4. **Failure and recovery.** Corrupt one backup and lose the primary; reject the corrupt backup and restore the valid one while measuring time and data loss.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** Verified restore, measured recovery and data-loss windows, and a reviewed incident record.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/05-recovery-and-governance.md)
