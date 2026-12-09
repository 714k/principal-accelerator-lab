# Milestone 03: Data and delivery

**Guiding exercises:** 021–030 in each category. Build the app while working through the exercises; the tenth exercise marks a review, not the start of implementation.

| Area | Independent app | Minimum verifiable deliverable |
| --- | --- | --- |
| Staff Software Engineering | [Billing](../02-staff/billing/README.md) | One invoice per idempotency key and a successful rollback with old clients still reading. |
| Platform Architecture | [Delivery Console](../01-platform/delivery-console/README.md) | Digest, verification result, canary decision and rollback command are reproducible. |
| AI Product Engineering | [Knowledge Studio](../03-ai-product/knowledge-studio/README.md) | Reproducible recall/ranking report and zero unauthorized retrieval results. |

## Suggested sequence within the milestone

1. **Billing (staff).** Follow its [build guide](../02-staff/billing/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.
2. **Delivery Console (platform).** Follow its [build guide](../01-platform/delivery-console/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.
3. **Knowledge Studio (ai-product).** Follow its [build guide](../03-ai-product/knowledge-studio/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.

The three apps use their own fixtures and do not require calls to one another. API or event connections are later extensions.

## Milestone completion criteria

1. Each app starts with its own commands and test data, without importing code or requiring another app to run.
2. Each app implements its deliverables, documents contracts and owners, and tests the failure and recovery defined in its README.
3. Declare measurable budgets before testing: correctness and latency always, plus cost, reliability, or AI quality as applicable.
4. Save observed results, commands, versions, observation windows, and a technical decision in each app’s evidence/ directory.
5. Keep each app as scaffolded or in_progress in the [tracker](../TRACKER.csv) until its evidence meets these criteria. Close the milestone when all three rows are done.

[All milestones](README.md) · [App index](../README.md)
