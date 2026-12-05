# 023. Shared runner strategy

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 023
- **Level:** Principal Engineer

## What to do

Design isolation, quotas, and cleanup for runners shared by multiple teams as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Kubernetes Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/), kind, and a policy-enforcing CNI: model ephemeral CI workers.
- ResourceQuota, RBAC, and NetworkPolicy: enforce team boundaries and bounded capacity.
- Python and kubectl: submit jobs, probe isolation, and check cleanup. Separate VMs are an alternative for stronger untrusted-code isolation.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two team queues and namespace-scoped job launchers. A local dispatcher should implement the fairness policy; namespace quotas alone do not guarantee fair queueing.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define the threat model, maximum queue delay, per-team concurrency, job lifetime, credential scope, and workspace/cache isolation. Use only synthetic secret markers.
2. Launch each job in a fresh pod with distinct temporary storage and a narrowly scoped service account. Prevent host mounts, privileged execution, cross-team networking, and shared writable caches.
3. Have an adversarial lab job attempt to read the other team marker through filesystem, API, and network paths. Verify denial separately for each path.
4. Flood team A with bounded long-running jobs while submitting short jobs for B. Apply dispatcher fairness and quotas and compare both teams queue delay and completion rate.
5. Kill jobs mid-run and verify pods, temporary volumes, and credentials are cleaned up. Reuse a worker slot to check no marker remains, detect configuration drift, and test expiring access exceptions and configuration rollback.

## Evidence to collect

Threat model, isolation probes, dispatcher policy, queue-delay comparison, cleanup checks, and documented shared-kernel limitations.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which an untrusted job tries to read another job's data and monopolizes capacity; prevent cross-job access and demonstrate fair allocation and cleanup between jobs. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
