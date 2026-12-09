# Milestone 05: Recovery and governance

**Guiding exercises:** 041–050 in each category. Build the app while working through the exercises; the tenth exercise marks a review, not the start of implementation.

| Area | Independent app | Minimum verifiable deliverable |
| --- | --- | --- |
| Staff Software Engineering | [Fulfillment](../02-staff/fulfillment/README.md) | At least 100 events processed with one business effect per event and a documented recovery timeline. |
| Platform Architecture | [Recovery Lab](../01-platform/recovery-lab/README.md) | Verified restore, measured recovery and data-loss windows, and a reviewed incident record. |
| AI Product Engineering | [AI Trust Center](../03-ai-product/ai-trust-center/README.md) | Policy decision, redacted trace, cohort eval and incident timeline support closure. |

## Suggested sequence within the milestone

1. **Fulfillment (staff).** Follow its [build guide](../02-staff/fulfillment/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.
2. **Recovery Lab (platform).** Follow its [build guide](../01-platform/recovery-lab/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.
3. **AI Trust Center (ai-product).** Follow its [build guide](../03-ai-product/ai-trust-center/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.

The three apps use their own fixtures and do not require calls to one another. API or event connections are later extensions.

## Milestone completion criteria

1. Each app starts with its own commands and test data, without importing code or requiring another app to run.
2. Each app implements its deliverables, documents contracts and owners, and tests the failure and recovery defined in its README.
3. Declare measurable budgets before testing: correctness and latency always, plus cost, reliability, or AI quality as applicable.
4. Save observed results, commands, versions, observation windows, and a technical decision in each app’s evidence/ directory.
5. Keep each app as scaffolded or in_progress in the [tracker](../TRACKER.csv) until its evidence meets these criteria. Close the milestone when all three rows are done.

[All milestones](README.md) · [App index](../README.md)
