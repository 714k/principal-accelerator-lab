# Partner API Hub

**Area:** Staff Software Engineering · **Milestone:** 02 · **Status:** scaffolded

Versioned partner-facing contracts and a browser integration console.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3102 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Expose REST/OpenAPI, GraphQL and gRPC contracts for a partner fixture.
2. Run consumer compatibility checks for two partner versions.
3. Require authenticated access and record contract decisions.

- **Failure to inject:** Block a breaking field change and an unauthorized partner request.
- **Recovery:** Restore compatible contracts and prove both partner versions work.
- **Acceptance evidence:** Two passing partner fixtures, a failing compatibility gate and an authorized recovery.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [02/015](../../../exercises/02-principal-frontend-architecture/015-frontend-api-contracts/README.md) · [02/016](../../../exercises/02-principal-frontend-architecture/016-backend-for-frontend/README.md) · [02/017](../../../exercises/02-principal-frontend-architecture/017-federated-graphql-and-clients/README.md) · [02/020](../../../exercises/02-principal-frontend-architecture/020-frontend-authentication-and-sessions/README.md) · [01/025](../../../exercises/01-principal-devops-platform-cicd/025-contract-testing-in-ci/README.md).

[Global milestone](../../milestones/02-contracts-and-control.md) · [Area](../README.md) · [App index](../../README.md)
