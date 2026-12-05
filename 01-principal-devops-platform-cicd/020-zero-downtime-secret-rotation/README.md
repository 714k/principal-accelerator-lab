# 020. Zero-downtime secret rotation

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 020
- **Level:** Principal Engineer

## What to do

Design a rotation protocol with coexistence and progressive revocation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- PostgreSQL and Docker Compose: provide a dependency with independently revocable database roles.
- A local secret-version store and Python clients: model notification, credential reload, and connection renewal.
- Prometheus or structured logs: track active credential version without recording secret values.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two service clients and two database roles with equivalent least-privilege grants. Use separate roles so the coexistence window is explicit.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define rotation owner, overlap duration, maximum stale-consumer age, revocation criteria, and rollback conditions. Record a healthy authentication baseline.
2. Provision credential v2 while v1 remains valid and publish a version notification. Implement client reload and bounded connection-pool recycling.
3. Migrate team A to v2 but deliberately keep team B on v1. Generate continuous traffic and detect B using credential-version telemetry.
4. Migrate B within the overlap window, then revoke v1 and terminate remaining sessions authenticated as the old role. Verify new and existing access paths obey the revocation policy.
5. Repeat with a missed deadline and exercise the defined containment decision. Detect secret-version drift, test exception expiry, and rehearse rollback before revocation; after revocation, recover by issuing a fresh credential rather than reusing a compromised one.

## Evidence to collect

Rotation state machine, redacted version timeline, stale-client alert, old-role rejection, and availability throughout the transition.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a consumer keeps using previous credentials during rotation; maintain service during the transition window and detect and revoke the lagging consumer's credentials. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
