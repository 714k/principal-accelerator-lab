# Reliability Center

**Area:** Platform Architecture · **Milestone:** 02 · **Status:** scaffolded

Service health, SLO and incident decision console.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3202 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Ingest route-level traces, metrics and logs for two services.
2. Calculate rolling SLIs, SLOs and error budgets.
3. Route actionable alerts to the owning service.

- **Failure to inject:** Make one low-volume route fail while aggregate availability looks healthy.
- **Recovery:** Detect the route regression, alert its owner and close the incident after the route recovers.
- **Acceptance evidence:** Per-route gate blocks an unsafe release and records the alert, mitigation and recovery windows.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [01/011](../../../exercises/01-principal-devops-platform-cicd/011-platform-slis-and-slos/README.md) · [01/012](../../../exercises/01-principal-devops-platform-cicd/012-operational-error-budgets/README.md) · [01/013](../../../exercises/01-principal-devops-platform-cicd/013-federated-observability/README.md) · [01/014](../../../exercises/01-principal-devops-platform-cicd/014-user-focused-alerting/README.md) · [01/015](../../../exercises/01-principal-devops-platform-cicd/015-telemetry-cardinality-and-cost/README.md).

[Global milestone](../../milestones/02-contracts-and-control.md) · [Area](../README.md) · [App index](../../README.md)
