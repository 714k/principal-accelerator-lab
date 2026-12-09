# Marketplace

**Area:** Staff Software Engineering · **Milestone:** 01 · **Status:** scaffolded

Two-tenant product catalog, cart and order workflow.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3101 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Serve two tenant catalogs and accept a versioned order request.
2. Keep tenant data isolated while v1 and v2 clients coexist.
3. Document ownership, API contracts and a rollback trigger.

- **Failure to inject:** Reject a cross-tenant order and an incompatible client contract without changing stored orders.
- **Recovery:** Restore a compatible contract and complete an order for each tenant.
- **Acceptance evidence:** Two independent tenants, one rejected cross-tenant write, and a successful retry after correction.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [02/001](../../../exercises/02-principal-frontend-architecture/001-multi-team-frontend-platform/README.md) · [02/003](../../../exercises/02-principal-frontend-architecture/003-shell-module-contracts/README.md) · [02/005](../../../exercises/02-principal-frontend-architecture/005-frontend-dependency-governance/README.md) · [02/008](../../../exercises/02-principal-frontend-architecture/008-design-system-as-a-product/README.md) · [01/003](../../../exercises/01-principal-devops-platform-cicd/003-platform-contracts-and-apis/README.md).

[Global milestone](../../milestones/01-foundations.md) · [Area](../README.md) · [App index](../../README.md)
