# 024. Scalable integration pipeline

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 024
- **Level:** Principal Engineer

## What to do

Design a parameterized pipeline with caching, parallelism, and mandatory controls as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Nx](https://nx.dev/docs/features/ci-features/affected) or an explicit dependency graph: select affected services transitively.
- A local pipeline script or CI workflow definition: orchestrate parallel jobs and mandatory checks.
- Docker Buildx and lock files: build reproducibly and partition caches by trusted inputs.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two services that depend on one shared library and a third unrelated fixture to check selection accuracy. A local pipeline is sufficient.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Declare dependency edges and version the shared pipeline interface. Define required checks, maximum parallelism, cache trust boundaries, and pipeline duration/cost targets.
2. Run a full clean build and test baseline. Add affected-service selection and cache keys containing lock file, toolchain, relevant source, and configuration identity.
3. Change only the shared library in a way that breaks one consumer. Verify both dependent services are selected even though their own files did not change.
4. Execute selected checks in parallel and make any mandatory failure block the promotion stage. Confirm the unrelated fixture is excluded only when the graph proves it is unaffected.
5. Compare warm-cache and cold-cache outcomes, rejecting stale or untrusted entries. Migrate one team to a new pipeline version, detect bypassed checks, test an expiring exception, and restore the old pipeline configuration.

## Evidence to collect

Dependency graph, affected-selection report, mandatory failure result, cache keys, duration/resource comparison, and rollback results.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a shared library change affects services that were not modified; select tests for dependent services and reject promotion when incompatibility is detected. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
