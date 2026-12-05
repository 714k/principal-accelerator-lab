# 042. Certificate and PKI management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 042
- **Level:** Principal Engineer

## What to do

Design automated certificate issuance, renewal, and revocation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Smallstep step-ca](https://smallstep.com/docs/step-ca/): issue local certificates and automate renewal.
- OpenSSL and curl: inspect chains, expiry, trust bundles, and handshake outcomes.
- Docker Compose and two TLS clients: model independent trust-store updates and reload behavior.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create a disposable PKI and two TLS consumers. Use independent test roots/intermediates to demonstrate a trust-bundle rollover with an explicit coexistence period.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define issuance, renewal, key storage, revocation/checking behavior, overlap window, and lagging-consumer alerts. Record whether clients enforce CRL/OCSP or rely on short lifetimes.
2. Issue baseline service certificates and verify hostname, chain, and expiration checks for both consumers. Automate renewal and prove the server reloads renewed certificates.
3. Create a replacement intermediate and test its chain against actual client trust stores. Include a client with pinned old intermediate trust so the lagging condition is observable even when other clients trust a common root.
4. Distribute an overlapping bundle before switching leaf issuance. Leave one client stale, detect its failure with synthetic handshakes, and update it before retiring old trust.
5. Exercise rejection of an expired certificate and the declared revocation path. Detect trust-store drift, test an expiring compatibility exception, and restore the prior valid chain only within the approved overlap window.

## Evidence to collect

PKI hierarchy, certificate fingerprints, renewal logs, client trust matrix, lagging-client detection, and rollover/restore results.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which an intermediate certificate authority rotates and a consumer does not update its trust configuration; maintain the coexistence window and detect the lagging consumer. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
