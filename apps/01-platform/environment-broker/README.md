# Environment Broker

**Area:** Platform Architecture · **Milestone:** 04 · **Status:** scaffolded

Tenant-scoped environment requests and desired-state reconciliation.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3204 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Render and validate a versioned environment request.
2. Apply tenant isolation, resource quotas and network policy.
3. Reconcile desired state through a GitOps workflow.

- **Failure to inject:** Reject a cross-tenant resource request and an invalid or stale desired generation.
- **Recovery:** Restore the controller and reconcile only the affected tenant.
- **Acceptance evidence:** Two isolated tenants, an actual policy rejection and a drift-to-recovery record.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [01/031](../../../exercises/01-principal-devops-platform-cicd/031-gitops-and-reconciliation/README.md) · [01/032](../../../exercises/01-principal-devops-platform-cicd/032-multi-environment-configuration/README.md) · [01/035](../../../exercises/01-principal-devops-platform-cicd/035-kubernetes-cluster-design/README.md) · [01/036](../../../exercises/01-principal-devops-platform-cicd/036-kubernetes-admission-policies/README.md) · [01/039](../../../exercises/01-principal-devops-platform-cicd/039-platform-networking-and-segmentation/README.md).

[Global milestone](../../milestones/04-retrieval-and-isolation.md) · [Area](../README.md) · [App index](../../README.md)
