# 003. Platform contracts and APIs

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 003
- **Level:** Principal Engineer

## What to do

Design versioned contracts for provisioning, quotas, and responsibilities as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [OpenAPI](https://spec.openapis.org/oas/latest.html) and oasdiff: describe provisioning APIs and identify breaking changes.
- FastAPI and pytest: implement a small API with two client fixtures.
- Docker Compose and k6: run consumers and measure API errors and latency.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create a provisioning endpoint and two clients that depend on a documented response field. Give each client an explicit supported API version.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define provisioning, quota, ownership, error, and idempotency contracts in OpenAPI. Add valid requests and cases for unsupported versions and quota violations.
2. Implement v1 and run both clients to capture successful provisioning, p95 latency, errors, and resource counts after repeated requests.
3. Create a proposed v2 schema that removes the field used by team B. Run oasdiff and client contract tests; make a nonzero compatibility result stop the local promotion script.
4. Introduce a temporary adapter or additive response that supports both clients. Migrate team A first and track remaining calls to v1 before migrating team B.
5. Apply an invalid schema outside the approved workflow, detect the mismatch, and test a time-limited compatibility exception. Route both clients back to the previous compatible implementation and verify resource integrity.

## Evidence to collect

OpenAPI versions, compatibility report, consumer fixtures, migration usage metrics, and rollback results.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a version removes a field used by a consumer; reject the incompatible change and migrate consumers with temporary compatibility. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
