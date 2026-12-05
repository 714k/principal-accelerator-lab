# 012. Operational error budgets

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 012
- **Level:** Principal Engineer

## What to do

Design a release policy tied to error budget consumption as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- Prometheus or timestamped event fixtures: supply reproducible budget-consumption data.
- [OPA](https://www.openpolicyagent.org/docs) and Python: implement release decisions and exception expiry.
- A local pipeline script: exercise promotion gates without publishing artifacts.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two service release requests, a fixed evaluation timestamp, and budget fixtures for healthy, exhausted, and unavailable telemetry states.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define budget calculation, release freeze threshold, permitted reliability fixes, approvers, maximum exception lifetime, and recovery conditions.
2. Implement a release decision that checks the service budget and telemetry freshness. Return a decision record containing inputs, rule version, timestamp, and explanation.
3. Run a healthy service release through the gate, then exhaust the other service budget immediately before a high-priority release and verify the default block.
4. Create a lab exception with owner, reason, approver, scope, and expiry. Verify only its intended release passes and expired or overbroad exceptions fail using a controlled clock.
5. Restore the budget and demonstrate normal release resumption. Detect a manual gate-policy change, migrate both consumers to the approved version, and revert policy while retaining the audit trail.

## Evidence to collect

Budget fixtures, policy cases, allowed/blocked release decisions, exception lifecycle, and recovery criteria results.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a service exhausts its budget before a high-priority release; block or authorize the release through an audited exception and verify its expiration. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
