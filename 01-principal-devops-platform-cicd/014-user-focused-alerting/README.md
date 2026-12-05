# 014. User-focused alerting

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 014
- **Level:** Principal Engineer

## What to do

Design an alerting policy based on symptoms, measurement windows, and owners as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Prometheus and promtool](https://prometheus.io/docs/prometheus/latest/configuration/unit_testing_rules/): define and test symptom-based alert rules.
- Alertmanager: group, inhibit, deduplicate, and route alerts.
- A local webhook recorder and k6: capture notifications from reproducible incidents.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two service owners and a local webhook receiver per team. Route only to lab receivers; no real paging integration is required.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define user-facing SLIs, ownership labels, runbook links, and severity. Use [multi-window burn-rate rules](https://sre.google/workbook/alerting-on-slos/) with explicit missing-data handling.
2. Write promtool fixtures for a brief spike, sustained errors, absent metrics, and two simultaneous service incidents. Verify expected firing and recovery times.
3. Configure Alertmanager grouping, notification intervals, routing, and inhibition for redundant symptom alerts. Record a baseline notification count without those controls.
4. Generate a short burst that creates many raw alerts, then a sustained budget-consuming failure. Confirm the burst is contained and sustained symptoms reach the correct local receiver.
5. Resolve the incident and verify recovery notifications. Stage a new rule version, detect an owner-label mismatch, test an expiring silence, and restore the prior routing configuration.

## Evidence to collect

Rule fixtures, routing configuration, raw-alert versus notification counts, delivery latency, and receiver ownership checks.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a brief degradation generates hundreds of redundant alerts; group alerts, detect sustained budget consumption, and verify routing to the correct team. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
