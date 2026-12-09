# Launchpad

**Area:** Platform Architecture · **Milestone:** 01 · **Status:** scaffolded

Self-service developer portal and service catalog.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3201 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Catalog two service owners and their versioned contracts.
2. Generate a service from a documented golden-path template.
3. Preview managed-field drift before applying a template update.

- **Failure to inject:** Reject an unknown owner and a manually changed platform-owned field.
- **Recovery:** Correct the catalog or template and provision a valid service without affecting the other owner.
- **Acceptance evidence:** Two independent service records, drift detection and a repeatable self-service command.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [01/001](../../../exercises/01-principal-devops-platform-cicd/001-internal-platform-as-a-product/README.md) · [01/002](../../../exercises/01-principal-devops-platform-cicd/002-multi-team-golden-paths/README.md) · [01/003](../../../exercises/01-principal-devops-platform-cicd/003-platform-contracts-and-apis/README.md) · [01/004](../../../exercises/01-principal-devops-platform-cicd/004-tenancy-and-isolation/README.md) · [01/007](../../../exercises/01-principal-devops-platform-cicd/007-control-plane-continuity/README.md).

[Global milestone](../../milestones/01-foundations.md) · [Area](../README.md) · [App index](../../README.md)
