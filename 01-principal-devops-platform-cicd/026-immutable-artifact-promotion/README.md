# 026. Immutable artifact promotion

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 026
- **Level:** Principal Engineer

## What to do

Design a workflow for promoting the same artifact across environments with supporting evidence as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- Docker Buildx and an OCI registry: build once and reference artifacts by digest.
- [Cosign](https://docs.sigstore.dev/cosign/verifying/verify/): verify signer identity and provenance at each promotion gate.
- Kustomize, JSON Schema, and kind: validate environment configuration and deploy to lab namespaces.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create dev, staging, and production-like namespaces for two services. Represent all promotions locally; no external publication is needed.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define a release manifest containing image digest, source revision, evidence references, configuration schema, and approval state. Separate environment configuration from artifact identity.
2. Build and sign one artifact per service, then deploy the same digest to dev and staging. Record digest and configuration hash after each step.
3. Make the production-like stage attempt a rebuild or use a moved tag. Resolve its digest and block promotion when it differs from the approved release manifest.
4. Inject an invalid environment override and reject it through schema and compatibility checks. Allow intentional environment differences only through versioned, validated configuration.
5. Promote the verified digest, then restore the previous release manifest and compatible configuration under continuous probes. Detect live drift and verify expiry of a scoped promotion exception.

## Evidence to collect

Release manifests, matching environment digests, configuration validation, rejected rebuild attempt, and rollback measurements.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which an environment tries to rebuild the artifact or alter its configuration; verify the digest and provenance and prevent inconsistent promotion. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
