# 022. Reproducible builds

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 022
- **Level:** Principal Engineer

## What to do

Design a hermetic build process and a record of dependencies and tools as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Docker Buildx/BuildKit](https://docs.docker.com/build/ci/github-actions/reproducible-builds/): control build inputs and output timestamps.
- A small compiled application, lock files, and a local dependency mirror: constrain toolchain and dependency resolution.
- sha256sum and diffoscope: compare artifact bytes and explain differences.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two service builds using the same toolchain. Define whether reproducibility applies to the application binary, filesystem archive, or OCI image manifest; compare that same object throughout.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Inventory source revision, compiler, base-image digest, dependencies, architecture, locale, and timestamps. Produce an input manifest and normalize time using a fixed SOURCE_DATE_EPOCH where supported.
2. Build once with a deliberately mutable dependency reference, change that dependency in the local mirror, and build again. Record the changed inputs and output digests.
3. Pin dependencies and toolchain by immutable identity, verify checksums, and prefetch required inputs. Disable build-step network access after prefetching to test hermeticity.
4. Rebuild in two clean builders with caches disabled or isolated. Compare artifact digests and use diffoscope to diagnose paths, timestamps, ordering, or embedded environment data.
5. Run both consumers against the reproduced artifact. Reject an unpinned input, detect toolchain drift, test exception expiry, and restore the previous verified artifact if the new process fails.

## Evidence to collect

Input manifests, mutable-dependency demonstration, isolated build transcripts, matching output hashes, and explained residual differences.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a mutable dependency changes between two runs; detect the divergence and reproduce the artifact from pinned inputs. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
