# TypeScript/Node.js applications

Fifteen independent applications are organized into three areas and [five milestones](milestones/README.md). Each app has its own package.json, port, code, and test scenarios. Application code and scripts use TypeScript/Node.js; SQL, YAML, and HCL are reserved for tool configuration when a milestone requires them.

Start with the [build sequence](WORKFLOW.md). Each app has its own `BUILD.md` steps, and each milestone links to the three applicable guides.

| Area | Apps | Index |
| --- | --- | --- |
| Staff Software Engineering | 5 | [View apps](02-staff/README.md) |
| Platform Architecture | 5 | [View apps](01-platform/README.md) |
| AI Product Engineering | 5 | [View apps](03-ai-product/README.md) |

## Status and execution

All 15 apps are scaffolded: they start and expose /health, but product features and external integrations remain to be implemented. Use the [tracker](TRACKER.csv) and each milestone's criteria to record progress. Each app can be started from its own directory with npm start; none requires another app at runtime.

Connections between apps are optional and should use versioned HTTP contracts. The nine [capstones](../exercises/04-staff-stack-capstones/README.md) provide cross-cutting evaluation after these milestones.

[Exercise index](../exercises/README.md)
