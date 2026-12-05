# 031. GitOps and reconciliation

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 031
- **Level:** Principal Engineer

## What to do

Design a declarative workflow with promotion, reconciliation, and drift control as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Argo CD](https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/), kind, and kubectl: reconcile desired and live state.
- Kustomize: separate shared bases from team/environment overlays.
- A local Git repository and timestamped curl probes: model approved revisions and monitor service continuity.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create a disposable local configuration repository reachable by the controller. Lab commits belong in that repository; no push or change to this training repository history is required.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define the authoritative configuration, ownership, promotion gates, drift policy, and break-glass procedure. Deploy two services from pinned revisions with explicit reconciliation settings.
2. Capture desired and live manifests, revision IDs, availability, and normal reconciliation delay. Verify both supported overlays and reject an invalid overlay before syncing.
3. Change one deployment directly with kubectl, then interrupt controller connectivity to its source repository. Preserve the manual diff, actor, timestamp, and observed service impact.
4. Confirm existing traffic continues and record why reconciliation cannot proceed. Restore connectivity and either revert unauthorized drift or adopt an explicitly reviewed emergency change according to policy.
5. Migrate one overlay to a new revision, exercise a time-limited emergency exception, and verify expiry. Restore prior desired manifests through the lab workflow and confirm both applications converge without residual drift.

## Evidence to collect

Desired/live snapshots, out-of-band diff, connectivity outage timeline, reconciliation result, and continuous-probe measurements.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which an operator modifies production outside the repository and the controller loses connectivity; detect drift, preserve evidence, and reconcile according to the agreed policy. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
