# Milestone 04: Retrieval and isolation

**Guiding exercises:** 031–040 in each category. Build the app while working through the exercises; the tenth exercise marks a review, not the start of implementation.

| Area | Independent app | Minimum verifiable deliverable |
| --- | --- | --- |
| Staff Software Engineering | [Operations Workspace](../02-staff/operations-workspace/README.md) | No stale overwrite, duplicate row or lost draft across the failure and recovery run. |
| Platform Architecture | [Environment Broker](../01-platform/environment-broker/README.md) | Two isolated tenants, an actual policy rejection and a drift-to-recovery record. |
| AI Product Engineering | [Support Copilot](../03-ai-product/support-copilot/README.md) | Citation and grounding checks pass with no unauthorized tool call. |

## Suggested sequence within the milestone

1. **Operations Workspace (staff).** Follow its [build guide](../02-staff/operations-workspace/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.
2. **Environment Broker (platform).** Follow its [build guide](../01-platform/environment-broker/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.
3. **Support Copilot (ai-product).** Follow its [build guide](../03-ai-product/support-copilot/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.

The three apps use their own fixtures and do not require calls to one another. API or event connections are later extensions.

## Milestone completion criteria

1. Each app starts with its own commands and test data, without importing code or requiring another app to run.
2. Each app implements its deliverables, documents contracts and owners, and tests the failure and recovery defined in its README.
3. Declare measurable budgets before testing: correctness and latency always, plus cost, reliability, or AI quality as applicable.
4. Save observed results, commands, versions, observation windows, and a technical decision in each app’s evidence/ directory.
5. Keep each app as scaffolded or in_progress in the [tracker](../TRACKER.csv) until its evidence meets these criteria. Close the milestone when all three rows are done.

[All milestones](README.md) · [App index](../README.md)
