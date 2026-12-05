# 016. Declarative infrastructure governance

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 016
- **Level:** Principal Engineer

## What to do

Design versioned modules and policies for declarative infrastructure as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [OpenTofu](https://opentofu.org/docs/): define modules, lock providers, and inspect plans.
- kind and the Kubernetes provider: provision local resources for two teams.
- Conftest and OPA: validate plan JSON and module-version policies.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create a versioned module for a namespace, quota, and sample workload. Give each team its own configuration and state boundary.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define module inputs, outputs, supported versions, ownership, and upgrade guarantees. Pin providers and module revisions and create positive and negative policy fixtures.
2. Run formatting, validation, plan generation, and Conftest checks before applying the lab configuration. Save the plan and baseline live-resource inventory.
3. Change a managed resource manually with kubectl and leave one team on an outdated module. Detect resource drift in a new plan and version drift in the module inventory.
4. Prepare a reviewed reconciliation diff, then apply it in the lab. Upgrade one team first, checking resource identity, availability, and quotas before updating the other.
5. Test a scoped exception with expiry and reject an unsupported module revision. Restore the prior compatible configuration through a new plan; verify no unexpected replacement or deletion.

## Evidence to collect

Versioned module, provider lock file, before/after plans, policy output, drift inventory, and migration measurements.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a manual change and an outdated version introduce drift; detect both deviations and reconcile through a reviewed change. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
