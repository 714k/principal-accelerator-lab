# 006. Delivery, observability and reliability

- **Track:** Staff stack integration capstone
- **Status:** pending; no implementation or evidence is supplied
- **Prerequisites:** [01/011](../../01-principal-devops-platform-cicd/011-platform-slis-and-slos/README.md) · [01/012](../../01-principal-devops-platform-cicd/012-operational-error-budgets/README.md) · [01/013](../../01-principal-devops-platform-cicd/013-federated-observability/README.md) · [01/024](../../01-principal-devops-platform-cicd/024-scalable-integration-pipeline/README.md) · [01/027](../../01-principal-devops-platform-cicd/027-slo-based-canary-deployments/README.md) · [01/031](../../01-principal-devops-platform-cicd/031-gitops-and-reconciliation/README.md) · [01/048](../../01-principal-devops-platform-cicd/048-multi-team-incident-response/README.md)

## Purpose

Operate one release through two CI systems, progressive delivery and observable rollback with consumer-level SLOs.

## Stack

- GitHub Actions and GitLab CI
- Argo CD and Argo Rollouts
- OpenTelemetry traces, metrics and logs
- Prometheus, Grafana, Alertmanager and Loki
- SLO and incident workflow

## Tools

- GitHub Actions
- GitLab CI
- CI/CD
- Argo CD
- Argo Rollouts
- GitOps
- OpenTelemetry
- Prometheus
- Grafana
- Alertmanager
- Loki
- logs
- traces
- metrics
- SLI
- SLO
- error budgets
- incident response

Every listed item requires a concrete command or reviewed artifact in [SPEC.md](SPEC.md); naming it is insufficient. Local containers, fixtures and test accounts keep the exercise reproducible. Commands shown below validate the catalog, not your implementation.

## Build

1. Run the same locked test/build/attestation gates in GitHub Actions and GitLab CI; compare their permissions, secret handling and outputs.
2. Instrument one request across two services with traces, metrics and logs; visualize per-consumer SLO and error budget in Grafana and route alerts by owner.
3. Deploy canary and rollback via GitOps when a low-volume route breaches its SLO, preserving the last known good revision.

Create the implementation under this exercise directory. Add scripts or a Makefile that a second engineer can run from a fresh checkout. Keep secrets and private data out of the repository.

## Failure and recovery

- **Inject:** Inject a Billing-only latency regression and a telemetry outage; show the canary holds or rolls back rather than promoting from missing data.
- **Recover:** Restore telemetry and the healthy artifact, replay the release, and write a timestamped incident timeline with owner and decision.

## Expected result

Both CI systems enforce the same gate; trace, dashboard, alert, canary decision, rollback and incident evidence agree on the affected consumer.

## Verification and evidence

From the repository root, verify the catalog first:

```bash
npm ci
npm run validate
```

Then run the commands you created for this capstone. Save tool versions, exact inputs, commands, observation windows, passing output, failing output and recovery output in an `evidence/` directory. Complete [SPEC.md](SPEC.md) with owners, budgets, alternatives and links to those files. A README or fixture alone does not meet the acceptance criteria.

[Capstone index](../README.md) · [TypeScript track](../../README.md)
