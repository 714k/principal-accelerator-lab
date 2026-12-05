# 032. Multi-environment configuration management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 032
- **Level:** Principal Engineer

## What to do

Design a versioned configuration hierarchy and compatibility validation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Kustomize](https://kubectl.docs.kubernetes.io/references/kustomize/) and kubectl: render shared configuration and environment overlays.
- JSON Schema and Conftest: validate required fields, types, and cross-field constraints.
- kind and a sample application with an explicit reload interface: apply configuration to one service at a time.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create base, development, staging, and production-like overlays for two services. Define whether each setting supports live reload or needs a targeted rollout.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define precedence, schema version, ownership, secret references, required parameters, and compatibility with each application version. Render and validate the baseline for every environment.
2. Implement validation of the final merged configuration, not just individual fragments. Store the configuration hash and last-known-good version per service.
3. Create a production override that deletes a required parameter. Verify rendering/validation blocks it before distribution and that the running service keeps its previous configuration.
4. Distribute a compatible change to one service and invoke its reload interface, or perform a scoped rolling update when required. Probe the other service to prove no fleet-wide restart occurs.
5. Inject live configuration drift, test expiry of an approved override, and restore the last valid configuration version. Verify application behavior and reload/rollout completion rather than only the ConfigMap contents.

## Evidence to collect

Hierarchy and schemas, rendered configs, rejected override, effective-version telemetry, and targeted restore measurements.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a production override removes a required parameter; reject the configuration and restore the last valid version without restarting all services. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
