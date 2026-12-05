# 047. Platform change governance

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 047
- **Level:** Principal Engineer

## What to do

Design a process for compatibility, deprecation, and change communication as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- OpenAPI and oasdiff: identify compatibility impact and deprecated interfaces.
- YAML/JSON Schema and a local policy script: validate owners, milestones, and expiring exceptions.
- [Pact Broker](https://docs.pact.io/pact_broker/can_i_deploy) or versioned consumer fixtures: prove coexistence and retirement readiness.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create a versioned platform API and two consumer inventories. Represent announcements and acknowledgments as local documents; no external messages are needed.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Write a change proposal with affected consumers, owner, compatible alternatives, adoption metrics, deprecation date, rollback window, and communication/acknowledgment requirements.
2. Introduce v2 alongside v1 and verify both contracts. Record calls by consumer/version and assign migration milestones with acceptance criteria.
3. Migrate team A while team B cannot meet the retirement date. Create a scoped exception for B with approver, mitigation, expiry, and a revised milestone.
4. Attempt to retire v1 while B still uses it and verify the retirement gate blocks. Advance the test clock past the exception and verify it triggers escalation or a block rather than silent renewal.
5. Migrate B, validate its contract and a declared no-usage window, then retire v1 gradually. Detect inventory drift and rehearse restoring the compatible endpoint while keeping the change/audit log complete.

## Evidence to collect

Change proposal, consumer/version inventory, local communication record, retirement decisions, exception lifecycle, and rollback proof.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a critical team cannot migrate before an API is retired; apply an exception with an expiration date and test coexistence and gradual retirement. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
