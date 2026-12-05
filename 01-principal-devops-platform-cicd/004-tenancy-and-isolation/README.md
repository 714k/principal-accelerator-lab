# 004. Tenancy and isolation model

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 004
- **Level:** Principal Engineer

## What to do

Design identity, network, compute, and cost boundaries per tenant as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [kind](https://kind.sigs.k8s.io/docs/user/quick-start/), kubectl, and Helm: create and inspect a disposable Kubernetes lab.
- [Cilium](https://docs.cilium.io/en/stable/installation/kind/): enforce NetworkPolicy; install it using the kind-specific networking configuration.
- k6 and Kubernetes metrics: generate tenant load and observe quota, latency, and resource usage.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two tenant namespaces with distinct service accounts and sample services. Use a CNI that enforces NetworkPolicy; namespaces alone do not isolate network traffic.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define tenant owners, permitted API actions, allowed network flows, ResourceQuota, LimitRange, and cost attribution labels. Record the expected isolation matrix.
2. Apply scoped RBAC and default-deny network policies with explicit DNS and required dependency access. Verify allowed requests and denied cross-tenant requests before adding load.
3. Send a bounded burst from tenant A that exceeds its quota. Record rejected pod creations, resource consumption, and tenant B availability under the same load profile.
4. Attempt tenant B API access using tenant A credentials and HTTP access from an A pod. Verify authorization denials and blocked network flows independently.
5. Remove excess workload, verify A recovers, and migrate its limits gradually while probing B. Detect a manual policy change and demonstrate expiry of a narrowly scoped exception before restoring the approved policy.

## Evidence to collect

RBAC checks, network reachability matrix, quota events, per-tenant measurements, and recovery logs.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a tenant exhausts its quota and sends traffic to another tenant; demonstrate isolation, effective limits, and recovery of the affected tenant. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
