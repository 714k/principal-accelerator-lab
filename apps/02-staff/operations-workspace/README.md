# Operations Workspace

**Area:** Staff Software Engineering · **Milestone:** 04 · **Status:** scaffolded

Searchable operations queue with forms, tables and offline drafts.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3104 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Provide paginated tables and filtered search over a seeded data set.
2. Preserve a draft through navigation and temporary disconnection.
3. Exercise browser, accessibility and visual regression checks.

- **Failure to inject:** Inject a stale search response and an offline replay conflict.
- **Recovery:** Show the latest authorized result and reconcile the saved draft once.
- **Acceptance evidence:** No stale overwrite, duplicate row or lost draft across the failure and recovery run.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [02/032](../../../exercises/02-principal-frontend-architecture/032-navigation-resilience/README.md) · [02/033](../../../exercises/02-principal-frontend-architecture/033-offline-design-and-synchronization/README.md) · [02/034](../../../exercises/02-principal-frontend-architecture/034-distributed-forms/README.md) · [02/036](../../../exercises/02-principal-frontend-architecture/036-scalable-table-architecture/README.md) · [02/037](../../../exercises/02-principal-frontend-architecture/037-search-and-complex-filters/README.md) · [02/040](../../../exercises/02-principal-frontend-architecture/040-continuous-accessibility-testing/README.md).

[Global milestone](../../milestones/04-retrieval-and-isolation.md) · [Area](../README.md) · [App index](../../README.md)
