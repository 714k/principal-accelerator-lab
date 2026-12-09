# Milestone 01: Foundations

**Guiding exercises:** 001–010 in each category. Build the app while working through the exercises; the tenth exercise marks a review, not the start of implementation.

| Area | Independent app | Minimum verifiable deliverable |
| --- | --- | --- |
| Staff Software Engineering | [Marketplace](../02-staff/marketplace/README.md) | Two independent tenants, one rejected cross-tenant write, and a successful retry after correction. |
| Platform Architecture | [Launchpad](../01-platform/launchpad/README.md) | Two independent service records, drift detection and a repeatable self-service command. |
| AI Product Engineering | [Eval Studio](../03-ai-product/eval-studio/README.md) | Frozen input manifest, cohort scores and a rejected then accepted promotion decision. |

## Suggested sequence within the milestone

1. **Marketplace (staff).** Follow its [build guide](../02-staff/marketplace/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.
2. **Launchpad (platform).** Follow its [build guide](../01-platform/launchpad/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.
3. **Eval Studio (ai-product).** Follow its [build guide](../03-ai-product/eval-studio/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.

The three apps use their own fixtures and do not require calls to one another. API or event connections are later extensions.

## Milestone completion criteria

1. Each app starts with its own commands and test data, without importing code or requiring another app to run.
2. Each app implements its deliverables, documents contracts and owners, and tests the failure and recovery defined in its README.
3. Declare measurable budgets before testing: correctness and latency always, plus cost, reliability, or AI quality as applicable.
4. Save observed results, commands, versions, observation windows, and a technical decision in each app’s evidence/ directory.
5. Keep each app as scaffolded or in_progress in the [tracker](../TRACKER.csv) until its evidence meets these criteria. Close the milestone when all three rows are done.

[All milestones](README.md) · [App index](../README.md)
