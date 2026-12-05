# 033. Container image strategy

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 033
- **Level:** Principal Engineer

## What to do

Design standards for minimal images, patching, and provenance as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Docker multi-stage builds](https://docs.docker.com/build/building/multi-stage/): separate build tooling from minimal runtime images.
- Trivy and Syft: inspect vulnerabilities and inventory base-image consumers.
- An OCI registry, Cosign, and kind: verify, deploy, and restore exact image digests.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two services sharing one pinned base-image digest. Record which deployed application digest was built from which base digest.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define approved bases, runtime user, supported architectures, patch deadline, provenance requirements, and image-size/startup targets. Capture both services baseline images.
2. Build multi-stage images with locked dependencies and a non-root runtime. Generate SBOMs and a base-to-build-to-deployment inventory.
3. Introduce a reproducible vulnerability finding for the shared base using a pinned scanner database or report fixture. Query the inventory to identify every affected consumer.
4. Rebuild both services from a corrected base, rerun behavior and vulnerability checks, and sign the replacement digests. Compare image size, cold start, and scan findings.
5. Roll out one consumer at a time and restore a previously verified safe digest if needed. Detect a mutable base-tag reintroduction and test expiry of a narrow patch exception without treating a vulnerable image as an approved fallback.

## Evidence to collect

Base-image standard, SBOM inventory, affected consumers, rebuild/scan reports, verified digests, and rollout metrics.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which several teams use a vulnerable base image; identify consumers, rebuild, and promote verified images with rollback support. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
