# How to build Marketplace

**Milestone 01 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3101/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Define Product, Cart, OrderV1, and OrderV2 with tenantId in src/contracts.ts; create Checkout and Billing fixtures, including an invalid contract and a foreign tenant.
2. **First usable feature.** Implement GET /catalog and POST /orders; store orders in a local adapter owned by this app and add a minimal catalog and cart view.
3. **Tools and tests.** Add runtime validation, contract tests for both versions, and browser tests for each tenant’s checkout flow.
4. **Failure and recovery.** Reject a cross-tenant order without changing data, restore a compatible contract, and repeat both tenants’ purchases.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** Two independent tenants, one rejected cross-tenant write, and a successful retry after correction.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/01-foundations.md)
