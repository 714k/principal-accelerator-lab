# 021. Software supply chain

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 021
- **Level:** Principal Engineer

## What to do

Design provenance, an SBOM, and artifact admission policies as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Syft](https://github.com/anchore/syft) and Trivy: generate SBOMs and evaluate dependency vulnerabilities.
- [Cosign](https://docs.sigstore.dev/cosign/verifying/verify/): sign and verify artifact digests and attestations.
- An OCI registry, Docker Buildx, and a local policy gate: associate artifacts with source, builder, and consumers.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Use two small containerized services and a lab registry. Keep signing keys outside source control; local keys are sufficient for this exercise.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define accepted builders, source revisions, SBOM format, vulnerability threshold, evidence freshness, and exception rules. Inventory deployments by image digest.
2. Build each image once, generate its SBOM, record build provenance, and attach signatures/attestations to the exact digest. Verify the expected signer and provenance fields.
3. Create a validly signed fixture with a policy-rejected vulnerable component and another with missing or untrusted provenance. Use a pinned scanner database or deterministic report fixture.
4. Run the promotion gate and verify both fixtures fail despite a valid signature. Trace the affected package through SBOMs to every dependent deployment.
5. Rebuild with corrected dependencies, regenerate evidence, and promote the replacement through the lab gate. Test expiring vulnerability exceptions, detect evidence drift, and restore a previously verified safe digest if needed.

## Evidence to collect

SBOMs, provenance records, signature verification, scanner/database versions, blocked decisions, and affected-deployment inventory.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a signed artifact contains a vulnerable dependency or has unknown provenance; block promotion and trace the component to affected deployments. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
