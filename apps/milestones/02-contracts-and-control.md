# Milestone 02: Contracts and control

**Guiding exercises:** 011–020 in each category. Build the app while working through the exercises; the tenth exercise marks a review, not the start of implementation.

| Area | Independent app | Minimum verifiable deliverable |
| --- | --- | --- |
| Staff Software Engineering | [Partner API Hub](../02-staff/partner-api-hub/README.md) | Two passing partner fixtures, a failing compatibility gate and an authorized recovery. |
| Platform Architecture | [Reliability Center](../01-platform/reliability-center/README.md) | Per-route gate blocks an unsafe release and records the alert, mitigation and recovery windows. |
| AI Product Engineering | [Agent Desk](../03-ai-product/agent-desk/README.md) | Trace, approval record and tool audit show no unauthorized effect. |

## Suggested sequence within the milestone

1. **Partner API Hub (staff).** Follow its [build guide](../02-staff/partner-api-hub/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.
2. **Reliability Center (platform).** Follow its [build guide](../01-platform/reliability-center/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.
3. **Agent Desk (ai-product).** Follow its [build guide](../03-ai-product/agent-desk/BUILD.md) through failure, recovery, and evidence. You can start the next app before closing this one, but each is assessed separately.

The three apps use their own fixtures and do not require calls to one another. API or event connections are later extensions.

## Milestone completion criteria

1. Each app starts with its own commands and test data, without importing code or requiring another app to run.
2. Each app implements its deliverables, documents contracts and owners, and tests the failure and recovery defined in its README.
3. Declare measurable budgets before testing: correctness and latency always, plus cost, reliability, or AI quality as applicable.
4. Save observed results, commands, versions, observation windows, and a technical decision in each app’s evidence/ directory.
5. Keep each app as scaffolded or in_progress in the [tracker](../TRACKER.csv) until its evidence meets these criteria. Close the milestone when all three rows are done.

[All milestones](README.md) · [App index](../README.md)
