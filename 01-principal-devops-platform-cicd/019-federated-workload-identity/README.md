# 019. Federated workload identity

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 019
- **Level:** Principal Engineer

## What to do

Design contracts for ephemeral identity between services and providers as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Keycloak OIDC](https://www.keycloak.org/securing-apps/oidc-layers): issue short-lived tokens for a local identity federation model.
- Docker Compose and two resource APIs: model distinct service audiences and trust boundaries.
- Python JWT validation and pytest: verify signature, issuer, audience, expiry, and renewal behavior.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create a lab issuer, two workload clients, and two API audiences. Model federation locally; any cloud-provider trust configuration is a separate extension.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define trusted issuer, workload subjects, intended audiences, allowed actions, token lifetime, clock tolerance, and renewal lead time. Avoid shared static API credentials.
2. Configure each resource API to validate signature, issuer, audience, expiry, and authorization claims. Prove that a valid token grants only its scoped capability.
3. Run a multi-request operation lasting longer than the token lifetime. Renew before the next authenticated request and measure errors and refresh latency.
4. Replay the token intended for API A against API B and verify rejection. Also test an expired token and an unknown issuer independently.
5. Change identity configuration for one consumer with an overlap window, then restore it if needed. Detect stale trust settings, test an expiring access exception, and confirm token values are redacted from evidence.

## Evidence to collect

Trust contracts, redacted claims, positive/negative authorization tests, renewal timeline, and per-consumer error measurements.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a token expires during an operation and another is reused outside its intended audience; renew without interruption and reject tokens with the wrong audience. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
