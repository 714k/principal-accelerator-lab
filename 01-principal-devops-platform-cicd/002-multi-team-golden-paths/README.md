# 002. Multi-team golden paths

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 002
- **Level:** Principal Engineer

## What to do

Design versioned templates for services, deployments, and observability as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Copier](https://copier.readthedocs.io/): generate services from a versioned template and exercise template updates.
- Docker Compose and curl: run generated services and monitor availability.
- JSON Schema and a local CI script: validate generated metadata, deployment settings, and exception records.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create one template and two generated service directories. Include a health endpoint, deployment configuration, telemetry settings, and the originating template version.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define template inputs and mandatory controls, including team ownership, resource limits, health checks, and telemetry. Generate both services from the same pinned template revision.
2. Create a v2 template with a compatible configuration change and a documented migration. Validate both template versions with positive and negative fixtures.
3. Keep team B on v1 and request a custom setting for team A. Represent the exception separately with approver, reason, owner, and expiry rather than editing the shared template silently.
4. Change a protected generated setting manually. Compare generated output and policy results against its recorded template revision and flag unauthorized drift.
5. Update team A using Copier, resolve customization conflicts, and roll out its generated configuration while probing team B. Restore the previous generated revision and verify exception expiry.

## Evidence to collect

Template revisions, generated service manifests, drift report, exception record, update diff, and availability measurements.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which one team needs an exception to the template while another remains on an older version; generate two services, detect drift, and migrate one without interrupting the other. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
