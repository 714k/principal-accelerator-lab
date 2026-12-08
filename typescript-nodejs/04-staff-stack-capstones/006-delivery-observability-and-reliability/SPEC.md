# 006. Delivery, observability and reliability — acceptance record

**Status:** open. Fill this record with observed evidence; do not copy expected text as a result.

## Required-tool evidence

Record a version and command for software; for a skill such as review or mentoring, link the reviewed artifact and participant feedback. Mark a row done only after inspecting the actual output.

| Tool or skill | Command or reviewed artifact | Observed result / evidence | Status |
| --- | --- | --- | --- |
| GitHub Actions | pending | pending | open |
| GitLab CI | pending | pending | open |
| CI/CD | pending | pending | open |
| Argo CD | pending | pending | open |
| Argo Rollouts | pending | pending | open |
| GitOps | pending | pending | open |
| OpenTelemetry | pending | pending | open |
| Prometheus | pending | pending | open |
| Grafana | pending | pending | open |
| Alertmanager | pending | pending | open |
| Loki | pending | pending | open |
| logs | pending | pending | open |
| traces | pending | pending | open |
| metrics | pending | pending | open |
| SLI | pending | pending | open |
| SLO | pending | pending | open |
| error budgets | pending | pending | open |
| incident response | pending | pending | open |

## Acceptance matrix

| Criterion | Command and observed result | Evidence | Status |
| --- | --- | --- | --- |
| Every required tool was exercised at its stated boundary; versions recorded. | pending | pending | open |
| Build tasks run from a fresh checkout with documented setup. | pending | pending | open |
| Injected failure is detected without crossing an ownership, security or data boundary. | pending | pending | open |
| Recovery passes the same workload and retains compatible consumer behavior. | pending | pending | open |
| Numeric correctness, latency, error and cost budgets have units and observation windows. | pending | pending | open |
| Owners, alternatives, rollout, rollback and residual risks are reviewed. | pending | pending | open |

## Decision log

- Environment and tool versions: pending.
- Date, participants and owners: pending.
- Inputs, commands and observation windows: pending.
- Baseline and expected result: Both CI systems enforce the same gate; trace, dashboard, alert, canary decision, rollback and incident evidence agree on the affected consumer.
- Injected failure and blast radius: Inject a Billing-only latency regression and a telemetry outage; show the canary holds or rolls back rather than promoting from missing data.
- Recovery and rollback trigger: Restore telemetry and the healthy artifact, replay the release, and write a timestamped incident timeline with owner and decision.
- Measured budgets and trade-offs: pending.
- Decision, limitations and follow-up: pending.

[Exercise](README.md)
