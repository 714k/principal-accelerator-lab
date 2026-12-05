# 041. DNS and service discovery

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 041
- **Level:** Principal Engineer

## What to do

Design a design for discovery, TTLs, and behavior when records are stale as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [CoreDNS](https://coredns.io/manual/toc/) and Docker Compose: run a local authoritative/caching DNS experiment.
- dig and curl: inspect TTLs and request destinations.
- Python clients with configurable DNS caching: represent two consumers with different cache behavior.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create old and replacement service instances and a dedicated lab DNS zone. Keep the zone isolated from the host resolver and real domains.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define discovery records, TTL, client cache limits, negative caching, connection lifetime, owner, and maximum stale-routing duration.
2. Run both clients against the old instance and record resolved addresses, effective TTL/cache duration, open connection reuse, latency, and error rate.
3. Publish the replacement address and retire the old instance while one client deliberately retains a stale cache or connection. Capture DNS responses separately from application destinations.
4. Detect continued traffic to the retired address and recover via bounded cache lifetime, re-resolution after connection failure, and connection-pool renewal. Compare recovery time with the stated objective.
5. Use an overlap window for a second cutover and restore the prior record if required. Detect record/configuration drift, test an expiring TTL exception, and verify recovery for both clients without unbounded retries.

## Evidence to collect

Zone configuration, authoritative/query results, client cache traces, cutover timeline, stale-address errors, and measured recovery.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a retired instance remains in client caches; detect the stale record and restore traffic within the stated objective. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
