# 035. Kubernetes cluster design

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 035
- **Level:** Principal Engineer

## What to do

Design a cluster topology and boundaries based on isolation, capacity, and operations as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [kind configuration](https://kind.sigs.k8s.io/docs/user/configuration/): build a local cluster with multiple workers.
- kubectl and Kustomize: manage topology spread, anti-affinity, quotas, and disruption settings.
- k6 and Kubernetes events: observe replica placement and availability during failure.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create at least three worker nodes and two team workloads with multiple replicas. Node or zone labels model topology; local containers do not provide independent physical zones.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Compare shared-cluster and separate-cluster alternatives. Define trust boundaries, critical replica targets, capacity reserve, maintenance ownership, and recovery objectives.
2. Apply resource requests/limits, quotas, readiness probes, topology spread, and disruption budgets. Verify critical replicas occupy distinct workers and there is spare scheduling capacity.
3. Capture steady-state throughput, replica placement, and resource usage. Start rolling updates for both teams while continuously probing their critical endpoints.
4. Stop a lab worker container during the updates. Record unavailable replicas, detection delay, pending pods, rescheduling time, and user-facing errors.
5. Restore the worker and verify workload distribution and convergence. Detect a placement-policy override, test an expiring capacity exception, and restore previous workload manifests without violating the critical-service target.

## Evidence to collect

Cluster topology, capacity rationale, placement snapshots, node-failure events, per-service availability, and recovery measurements.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a node failure coincides with a deployment involving multiple teams; keep critical replicas available and demonstrate distribution and recovery. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
