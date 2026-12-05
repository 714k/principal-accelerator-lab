# 043. Shared cost management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 043
- **Level:** Principal Engineer

## What to do

Design an attribution model and budgets for shared resources as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [OpenCost](https://opencost.io/docs/) and Prometheus, optional: inspect Kubernetes cost allocation.
- Python and CSV fixtures: provide deterministic cost/usage data without a paid cloud account.
- JSON Schema or OPA: enforce required ownership labels and budget rules.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two teams, a shared-resource pool, and a fixed reporting period. Use synthetic unit prices with explicit units when real billing data is unavailable.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define direct costs, shared-cost allocation, idle capacity, unattributed bucket, budget owners, and alert thresholds. Compare usage-based and equal-share allocation.
2. Generate a baseline ledger with resource ID, team, time interval, usage quantity, and unit rate. Reconcile allocated plus unattributed cost to the total input ledger.
3. Inject untagged usage and a workload that exceeds its team budget. Verify the model surfaces both the unattributed amount and the overspend without silently redistributing them.
4. Apply ownership-label controls and agreed alerts/limits, such as throttling discretionary jobs. Measure the cost reduction and verify critical-service SLOs remain within target.
5. Change allocation policy with an overlap report, detect label drift, and test expiry of a budget exception. Restore the previous policy and retain a reproducible explanation for every charge.

## Evidence to collect

Cost ledger, unit-price assumptions, allocation rules, reconciliation totals, untagged-cost report, and budget enforcement results.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a service incurs untagged costs and exceeds its budget; identify unattributed costs and apply agreed alerts and limits. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
