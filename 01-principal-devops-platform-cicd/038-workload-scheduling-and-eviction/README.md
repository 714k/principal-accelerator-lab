# 038. Workload scheduling and eviction

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 038
- **Level:** Principal Engineer

## What to do

Design per-service priorities, reservations, and disruption budgets as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Kubernetes disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/), kind, and kubectl: exercise scheduling and voluntary eviction.
- PriorityClass, resource requests, and topology spread: reserve capacity for critical services.
- A timestamped traffic probe and Kubernetes events: correlate evictions with user impact.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create a multi-worker lab with critical and best-effort workloads from two teams. Leave a declared capacity margin and distinguish node failure from voluntary maintenance.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define service priorities, resource reservations, maximum unavailable replicas, and maintenance sequence. Record that PodDisruptionBudgets constrain voluntary evictions, not every failure or preemption.
2. Apply priority classes, requests, placement rules, and disruption budgets. Verify baseline critical replica count and the capacity required to honor each budget.
3. Reduce schedulable capacity by cordoning one worker, then drain another with the eviction API and normal budget enforcement. Record blocked evictions and pending replacements.
4. Confirm critical replicas and request success stay within target while best-effort work queues or is reduced according to policy. If drain blocks, restore capacity rather than bypassing the budget.
5. Uncordon workers and verify recovery. Detect an unauthorized priority/PDB change, test expiry of a maintenance exception, and restore previous scheduling settings while observing availability.

## Evidence to collect

Priority/reservation matrix, disruption budgets, drain events, blocked evictions, replica timeline, and recovery probes.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a capacity reduction coincides with node maintenance; preserve critical workloads and verify that evictions respect the budget. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
