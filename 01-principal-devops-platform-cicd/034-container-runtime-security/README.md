# 034. Container runtime security

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 034
- **Level:** Principal Engineer

## What to do

Design permission, filesystem, and runtime isolation profiles as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Kubernetes security contexts](https://kubernetes.io/docs/tasks/configure-pod-container/security-context/) and kind: restrict runtime identities and permissions.
- Pod Security Admission: reject privileged or otherwise forbidden pod specifications.
- kubectl, shell probes, and optional Falco: capture denials and runtime observations.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two legitimate workloads and dedicated adversarial probe pods in a disposable namespace. Use only lab files and identities.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define permitted writes, user IDs, Linux capabilities, service-account access, and required kernel isolation. List which defenses are enforced by admission versus the runtime.
2. Configure non-root execution, read-only root filesystem, dropped capabilities, disabled privilege escalation, and RuntimeDefault seccomp. Mount writable temporary storage only where required.
3. Attempt to create a privileged pod and verify admission rejection. In an accepted restricted pod, attempt a protected-path write and a capability-requiring action; capture runtime denials.
4. Run legitimate traffic and necessary temporary-file operations for both consumers. Compare startup time, errors, and resource overhead with the baseline.
5. Migrate one workload profile at a time, detect a weakened live setting, and test expiry of a scoped compatibility exception. Restore a compatible restricted profile and document remaining shared-kernel risks.

## Evidence to collect

Security profiles, rejected pod specification, runtime denial logs, legitimate-operation results, and migration/rollback measurements.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a container tries to escalate privileges or write to a protected path; block both actions and record evidence without affecting authorized workloads. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
