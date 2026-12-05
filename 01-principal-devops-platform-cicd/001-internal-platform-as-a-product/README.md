# 001. Internal platform as a product

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 001
- **Level:** Principal Engineer

## What to do

Design a catalog of capabilities, owners, and self-service contracts as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- Python, PyYAML, and JSON Schema: implement and validate a small capability catalog and provisioning CLI.
- Docker Compose: run two sample consumers and their provisioned dependencies locally.
- [Backstage Software Catalog](https://backstage.io/docs/features/software-catalog/): reference for ownership and catalog metadata; a running portal is optional.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create a catalog containing two teams, two services, capability versions, owners, and support boundaries. Use a local CLI as the self-service entry point.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Write a capability schema with version, inputs, outputs, quotas, owner, and deprecation date. Create valid and incompatible request fixtures for both teams.
2. Implement an idempotent provisioning command that validates a request, creates its Compose resources, and returns an inventory entry. Reject incompatible requests before allocating resources.
3. Automate onboarding for both services from a clean environment. Record provisioning duration, successful requests, manual interventions, and which catalog version each service adopts.
4. Make one team require v2 while the other stays on v1. Run both contracts concurrently; add a compatibility check and reject an unsupported version.
5. Introduce an unmanaged resource and a temporary quota exception. Detect drift, enforce the exception expiry, migrate one consumer to v2, and return it to v1 while continuously probing both services.

## Evidence to collect

Catalog, schemas, onboarding requests, timing results, version compatibility report, and coexistence/rollback probe logs.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which two teams require incompatible versions of a capability; onboard two services without manual steps and measure adoption and time to production. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
