# 046. Reliable asynchronous processing

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 046
- **Level:** Principal Engineer

## What to do

Design event contracts, idempotency, and failed-message handling as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [RabbitMQ](https://www.rabbitmq.com/docs/dlx) and Docker Compose: provide acknowledgments, redelivery, and a dead-letter queue.
- PostgreSQL: store idempotency keys, entity versions, and durable business effects.
- Python consumers and pytest: inject duplicate, reordered, and poison messages deterministically.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two consumers and an event schema containing event ID, entity ID, version, timestamp, and correlation ID. Seed expected final state for every entity.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define ordering scope, delivery guarantees, deduplication retention, maximum retries, quarantine ownership, replay authorization, and processing/queue-age objectives.
2. Implement an inbox/idempotency record and business update in one database transaction. Acknowledge only after commit and reject unsupported event contract versions.
3. Deliver duplicate IDs and out-of-order entity versions, including a crash after commit but before acknowledgment. Verify exactly one durable effect and the declared stale/gap handling.
4. Send a poison message, enforce bounded retries, and move it to the dead-letter path with its error history. Correct the cause and replay through an audited path preserving identity and deduplication guarantees.
5. Migrate one consumer schema version while the other remains old, detect configuration drift, and test expiry of a replay exception. Restore prior compatible code and reconcile final state, queue depth, and trace history.

## Evidence to collect

Event schemas, transaction assertions, reordered/duplicate fixtures, dead-letter history, audited replay, and final-state checks.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a duplicate message arrives out of order and another cannot be processed; prevent duplicate effects and recover the failed message with traceability. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
