# Agent Desk

**Area:** AI Product Engineering · **Milestone:** 02 · **Status:** scaffolded

Bounded task automation with authorized tools and human approval.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3302 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Run a bounded agent workflow with explicit time and cost limits.
2. Expose a versioned tool contract through MCP.
3. Require user-scoped authorization and human approval for a sensitive action.

- **Failure to inject:** Inject a model-requested privilege escalation and an expired approval.
- **Recovery:** Deny both attempts and complete a fresh authorized task after approval.
- **Acceptance evidence:** Trace, approval record and tool audit show no unauthorized effect.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [03/011](../../../exercises/03-principal-ai-systems-llmops/011-agents-with-operational-limits/README.md) · [03/014](../../../exercises/03-principal-ai-systems-llmops/014-workflow-state-and-recovery/README.md) · [03/016](../../../exercises/03-principal-ai-systems-llmops/016-tool-authorization/README.md) · [03/017](../../../exercises/03-principal-ai-systems-llmops/017-human-approval-of-actions/README.md) · [03/018](../../../exercises/03-principal-ai-systems-llmops/018-mcp-protocol-and-contracts/README.md) · [03/020](../../../exercises/03-principal-ai-systems-llmops/020-mcp-server-security/README.md).

[Global milestone](../../milestones/02-contracts-and-control.md) · [Area](../README.md) · [App index](../../README.md)
