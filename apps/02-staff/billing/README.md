# Billing

**Area:** Staff Software Engineering · **Milestone:** 03 · **Status:** scaffolded

Subscriptions, invoices and a tenant-aware billing dashboard.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3103 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Create subscription and invoice records in a transactional store.
2. Enforce idempotent invoice creation across retries.
3. Measure authorization, privacy and browser performance for both tenants.

- **Failure to inject:** Inject a duplicate payment event and a failed data migration without a duplicate invoice.
- **Recovery:** Replay the event safely and complete an expand-contract migration.
- **Acceptance evidence:** One invoice per idempotency key and a successful rollback with old clients still reading.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [01/028](../../../exercises/01-principal-devops-platform-cicd/028-blue-green-deployments/README.md) · [01/029](../../../exercises/01-principal-devops-platform-cicd/029-expand-contract-data-migrations/README.md) · [01/030](../../../exercises/01-principal-devops-platform-cicd/030-feature-flag-governance/README.md) · [02/021](../../../exercises/02-principal-frontend-architecture/021-ui-authorization-and-capabilities/README.md) · [02/026](../../../exercises/02-principal-frontend-architecture/026-web-performance-budgets/README.md).

[Global milestone](../../milestones/03-data-and-delivery.md) · [Area](../README.md) · [App index](../../README.md)
