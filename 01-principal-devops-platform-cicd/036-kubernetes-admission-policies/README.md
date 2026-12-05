# 036. Kubernetes admission policies

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 036
- **Level:** Principal Engineer

## What to do

Design versioned policies for identity, images, and resources as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Kyverno](https://kyverno.io/docs/guides/admission-controllers/) and its CLI: test and enforce versioned admission policies.
- kind, Helm, and kubectl: operate the lab controller and inspect webhook configuration.
- A local exception registry and request script: evaluate scope, approval, expiry, and admission latency.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create policies and valid/invalid pod fixtures for two teams. Plan controller recovery so its own pods are not blocked by the outage policy being tested.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define required ownership, image digest/source, and resource limits. Specify enforcement scope, webhook failurePolicy, timeout, and the trade-off between availability and enforcement.
2. Run CLI fixtures before installing policies in audit mode, then enforce for one namespace and finally both. Capture baseline admission latency and accepted/rejected decisions.
3. Create a scoped exception with approver and expiry. Implement expiry enforcement in the chosen registry/policy workflow and test before, during, and after its validity window.
4. Make the admission controller unavailable during a workload update. Check whether valid and invalid requests are blocked or admitted exactly as the configured failure policy requires.
5. Restore controller availability and reconcile any resources admitted during the gap. Detect webhook/policy drift and rehearse restoring the approved policy version while keeping recovery operations possible.

## Evidence to collect

Policy fixtures, webhook settings, exception lifecycle, controller-outage decisions, latency, and post-recovery reconciliation.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which an admission controller is unavailable during an update; apply the defined failure policy and demonstrate recovery and audited exceptions. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
