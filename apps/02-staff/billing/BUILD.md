# How to build Billing

**Milestone 03 · Current status: scaffolded.** These instructions describe remaining work; the initial server exposes only / and /health.

## Preparation

1. Read this app’s README and the supporting exercises in the listed order. Run each exercise baseline before applying its mechanism to the app.
2. From this directory, run `npm run check` and `npm start`. In another terminal, request `http://localhost:3103/health`. Create `fixtures/` and `evidence/` inside this app; do not import code or data from another app.
3. Record owners, contract versions, trust boundaries, and applicable correctness, latency, and cost/quality budgets in `evidence/plan.md`. Define the observation window before measuring.

## Implementation order

1. **Contracts and cases.** Define Subscription, Invoice, and PaymentEvent in src/contracts.ts; create duplicate events and initial records for two tenants.
2. **First usable feature.** Implement a transaction that creates an invoice and stores its idempotency key; add subscription and invoice lookup endpoints.
3. **Tools and tests.** Add the billing UI, tenant authorization, and an expand-contract migration compatible with older clients.
4. **Failure and recovery.** Replay a duplicate event and fail the migration; verify one invoice per key and restore reads for older clients.
5. **Final verification.** From a clean state, run the successful case, failure, and recovery with the same input. Save commands, versions, outputs, metrics, and a technical decision in `evidence/`. Complete all three README deliverables.

## Completion

- **Required result:** One invoice per idempotency key and a successful rollback with old clients still reading.
- Set `../../TRACKER.csv` to `in_progress` when you start. Change it to `done` only when reproducible evidence supports the deliverables and required result.
- If an external integration requires credentials or incurs cost, run it in a disposable environment and retain a local mode with the app’s own fixtures.

[App](README.md) · [General sequence](../../WORKFLOW.md) · [Global milestone](../../milestones/03-data-and-delivery.md)
