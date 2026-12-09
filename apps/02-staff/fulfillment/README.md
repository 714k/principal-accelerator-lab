# Fulfillment

**Area:** Staff Software Engineering · **Milestone:** 05 · **Status:** scaffolded

Order preparation, shipment state and event-driven worker operations.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3105 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Consume versioned order events and persist shipment state.
2. Use inbox/outbox records for idempotent processing.
3. Expose an operator view for backlog, failures and replays.

- **Failure to inject:** Crash after committing an effect but before acknowledging its event.
- **Recovery:** Replay the event and drain a dead-letter case without duplicating shipment state.
- **Acceptance evidence:** At least 100 events processed with one business effect per event and a documented recovery timeline.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [01/046](../../../exercises/01-principal-devops-platform-cicd/046-reliable-asynchronous-processing/README.md) · [01/048](../../../exercises/01-principal-devops-platform-cicd/048-multi-team-incident-response/README.md) · [02/041](../../../exercises/02-principal-frontend-architecture/041-frontend-continuous-delivery/README.md) · [02/044](../../../exercises/02-principal-frontend-architecture/044-client-error-management/README.md) · [02/050](../../../exercises/02-principal-frontend-architecture/050-frontend-platform-evolution/README.md).

[Global milestone](../../milestones/05-recovery-and-governance.md) · [Area](../README.md) · [App index](../../README.md)
