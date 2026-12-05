# 005. Multi-region architecture

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 005
- **Level:** Principal Engineer

## What to do

Design an active topology and failover strategy with explicit consistency guarantees as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- Docker Compose and HAProxy: model two regions and a controlled traffic switch.
- [PostgreSQL streaming replication](https://www.postgresql.org/docs/current/warm-standby.html): exercise primary/standby behavior and replication lag.
- Toxiproxy and a Python load client: isolate replication and record acknowledged writes.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Model each region as a separate Compose network with service instances and a database primary or standby. This models failover semantics, not independent physical failure domains.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Choose single-writer active/passive or justify another topology. Define write acknowledgment semantics, fencing, conflict policy, RTO, RPO, and routing ownership.
2. Generate uniquely identified writes from two consumers. Record acknowledgment timestamps, replicated sequence numbers, routing state, and normal replication lag.
3. Partition the primary region with writes in flight. Fence its write access before promoting the standby; document how authority is established during a partition.
4. Switch traffic to the promoted region. Calculate recovery time from the declared incident start and compare acknowledged IDs with surviving rows to measure actual data loss.
5. Reconnect the former primary as a rebuilt standby, reconcile retained evidence, and verify no duplicate effects. Rehearse a controlled failback only after replication catches up; test stale routing detection and an expiring failover exception.

## Evidence to collect

Topology, fencing decisions, acknowledged-write ledger, replication positions, measured RTO/RPO, and failback checks.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a region becomes isolated with writes in flight; fail over, measure RTO and RPO, and reconcile without exceeding the agreed data loss budget. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
