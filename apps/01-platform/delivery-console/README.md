# Delivery Console

**Area:** Platform Architecture · **Milestone:** 03 · **Status:** scaffolded

Artifact build, policy and progressive deployment control.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3203 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Build and identify an immutable container artifact.
2. Verify dependency inventory, signature and release policy.
3. Promote a canary from predeclared SLO measurements.

- **Failure to inject:** Reject a tampered artifact and abort a canary with a failing SLO window.
- **Recovery:** Restore the prior signed digest and stable traffic without a new build.
- **Acceptance evidence:** Digest, verification result, canary decision and rollback command are reproducible.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [01/021](../../../exercises/01-principal-devops-platform-cicd/021-software-supply-chain/README.md) · [01/022](../../../exercises/01-principal-devops-platform-cicd/022-reproducible-builds/README.md) · [01/024](../../../exercises/01-principal-devops-platform-cicd/024-scalable-integration-pipeline/README.md) · [01/026](../../../exercises/01-principal-devops-platform-cicd/026-immutable-artifact-promotion/README.md) · [01/027](../../../exercises/01-principal-devops-platform-cicd/027-slo-based-canary-deployments/README.md) · [01/030](../../../exercises/01-principal-devops-platform-cicd/030-feature-flag-governance/README.md).

[Global milestone](../../milestones/03-data-and-delivery.md) · [Area](../README.md) · [App index](../../README.md)
