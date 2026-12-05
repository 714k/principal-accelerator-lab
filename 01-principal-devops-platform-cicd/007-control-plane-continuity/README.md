# 007. Control plane continuity

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 007
- **Level:** Principal Engineer

## What to do

Design separation between the control plane and data plane with safe degradation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Argo CD](https://argo-cd.readthedocs.io/en/stable/) and kind: separate deployment reconciliation from running workloads.
- kubectl and Kustomize: define two services and inspect rollout state.
- k6 or a timestamped curl loop: measure traffic during controller interruption.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Deploy two services through a lab Argo CD instance. Keep the Kubernetes API and existing data-plane pods running during the deployment-manager outage.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Document which functions require Argo CD and which continue using existing configuration. Define acceptable deployment delay and request availability during an outage.
2. Deploy a baseline revision for both teams and introduce a new revision with readiness checks and a bounded rollout. Start continuous requests before the update.
3. Interrupt the Argo CD application controller during reconciliation. Capture desired revision, live objects, replica readiness, and any partially applied changes.
4. Confirm existing traffic still meets the agreed target. Prevent competing deployment writers and record which changes must wait until reconciliation is restored.
5. Restart the controller and either finish reconciliation or restore the previous desired manifests in the lab source. Verify consistent configuration, detect manual drift, and expire a temporary operational exception.

## Evidence to collect

Control/data-plane dependency map, controller outage timestamps, traffic results, resource snapshots, and final reconciled revision.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which the deployment manager stops responding during a deployment; maintain existing traffic and resume or roll back without leaving a partial configuration. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
