# 040. Service mesh and resilience boundaries

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 040
- **Level:** Principal Engineer

## What to do

Design traffic, identity, and timeout policies between services as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Istio traffic management](https://istio.io/latest/docs/concepts/traffic-management/), kind, and istioctl: apply mesh timeouts, retries, and identity policies.
- Two client services and one injectable-failure backend: model shared dependency access.
- k6, Prometheus, and distributed tracing: count attempts at both client and proxy layers.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Route both consumers through a lab mesh and make application retries independently configurable. Tag requests so backend attempts can be tied to one original operation.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define service identities, authorized calls, end-to-end deadlines, safe retryable operations, and a total attempt budget. State which layer owns retries.
2. Capture healthy requests and mesh overhead, then enable retries in both client and mesh. Fail the backend and measure actual attempts per original request.
3. Show the multiplicative amplification and deadline violations using metrics and traces. Disable retries in one layer or divide a bounded total budget explicitly.
4. Configure timeout alignment, bounded concurrency, and backoff where supported. Repeat the same outage and verify total attempts, latency, and downstream load remain within limits.
5. Restore the backend and verify no recovery surge. Migrate one consumer policy first, detect an unauthorized retry override, test exception expiry, and restore the previous verified mesh policy.

## Evidence to collect

Mesh policies, retry ownership contract, per-request attempt traces, amplification comparison, and recovery behavior.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which mesh retries and client retries multiply during an outage; limit total attempts and verify the impact on latency and load. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
