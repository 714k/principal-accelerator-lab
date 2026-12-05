# 027. SLO-based canary deployments

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 027
- **Level:** Principal Engineer

## What to do

Design a progressive release controller with metric analysis and abort conditions as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Argo Rollouts](https://argo-rollouts.readthedocs.io/en/stable/features/analysis/), kind, and kubectl: automate canary steps and analysis.
- Prometheus and k6: measure candidate/stable metrics by bounded route label.
- A supported traffic router such as Istio: enforce configured request weights; replica weighting alone gives approximate distribution.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Deploy stable and candidate versions for two services. Include a critical low-volume route and label metrics by route and release version.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define canary weights, observation windows, minimum samples, route-specific success/latency thresholds, and behavior for missing or inconclusive data.
2. Create an AnalysisTemplate that evaluates each critical route separately. Verify the healthy candidate passes and malformed or unavailable metrics cannot silently authorize promotion.
3. Introduce a regression only in the low-volume route. Generate enough synthetic traffic for that route to reach the declared sample floor while keeping the overall aggregate healthy.
4. Start the rollout and verify route-specific analysis fails, further promotion stops, and traffic returns automatically to the stable version. Record detection and recovery time.
5. Repeat with a fixed candidate and compare error-budget consumption. Detect manual weight changes, test expiry of a rollout exception, and validate both consumers after restoring stable routing.

## Evidence to collect

Rollout and analysis manifests, per-route sample counts, measured weights, failed analysis, automatic abort, and stable-service probes.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which the new version degrades only a low-volume path; detect degradation per path, stop the rollout, and roll back automatically. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
