# 048. Multi-team incident response

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 048
- **Level:** Principal Engineer

## What to do

Design a protocol for coordination, escalation, and decision logging as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Google SRE incident response guidance](https://sre.google/workbook/incident-response/): define incident roles and decision flow.
- Docker Compose, Toxiproxy, and k6: create an incident spanning two service owners.
- Prometheus and a timestamped Markdown/CSV log: correlate symptoms, actions, and recovery.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Assign incident commander, operations lead, communications role, and two service owners; one person may play several roles in a tabletop simulation. Use local message transcripts.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define severity, escalation paths, handover, decision authority, user-impact metrics, and recovery criteria. Prepare a shared dependency map and timestamp format.
2. Capture a healthy baseline, then inject a dependency outage that produces conflicting service alerts. Start detection and response clocks and record what each role initially knows.
3. Declare one incident owner, validate user impact from agreed SLIs, and assign bounded investigations. Record hypotheses, evidence, decisions, owners, and timestamps.
4. Apply containment, such as shedding best-effort load or restoring a compatible configuration. Confirm both services recover using metrics and integrity checks before closing the incident.
5. Reconstruct detection, acknowledgment, mitigation, and recovery times. Test a handover and expiring emergency-access exception, identify runbook drift, and rehearse returning temporary mitigations to normal operation.

## Evidence to collect

Role matrix, incident transcript, metric-backed timeline, containment results, handover record, and follow-up actions with owners.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which an outage affects services with different owners and conflicting signals; identify the incident owner, contain the impact, and reconstruct the timeline using metrics. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
