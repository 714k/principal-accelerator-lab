# 049. Platform war game

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 049
- **Level:** Principal Engineer

## What to do

Design a coordinated exercise involving regional loss and dependency degradation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- Docker Compose or two kind clusters: represent two regional environments.
- [Toxiproxy](https://github.com/Shopify/toxiproxy) and a timestamped load client: inject dependency degradation and regional isolation.
- Local runbooks and independent communication transcripts: rehearse primary-channel loss without contacting real teams.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Prepare a regional topology for two services, an independent controller, and primary/backup communication paths represented in the exercise log.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define scenario injects, roles, allowed impact, stop conditions, critical user journeys, data-integrity assertions, and RTO/RPO. Confirm backup communications and recovery access work before starting.
2. Run baseline traffic with uniquely identified writes and record replication state. Give participants only the runbooks and evidence they would have during an actual incident.
3. Isolate one region and mark the primary communication channel unavailable at the same timestamp. Add progressive latency to a surviving dependency to test prioritization under reduced capacity.
4. Activate backup communications, establish one incident owner, fence unsafe writes, and execute regional failover. Record decision delays, user impact, recovery time, and acknowledged-write loss.
5. Use automatic or controller-triggered aborts when limits are exceeded. Restore dependencies and reconcile data before failback; detect runbook drift, expire emergency exceptions, and record gaps, owners, and a repeat-exercise plan.

## Evidence to collect

Scenario schedule, backup-channel activation, incident/decision timeline, fencing and failover evidence, RTO/RPO, and recovery checks.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a region and the primary communication channel fail simultaneously; execute the contingency plan, measure recovery, and record decisions and gaps. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
