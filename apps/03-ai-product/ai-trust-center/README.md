# AI Trust Center

**Area:** AI Product Engineering · **Milestone:** 05 · **Status:** scaffolded

AI policy, telemetry, drift and incident review.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3305 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Validate structured outputs and apply versioned moderation policy.
2. Trace model, retrieval and tool stages without exposing private data.
3. Detect quality drift and coordinate a safe model rollback.

- **Failure to inject:** Inject a malformed output, private-data leak attempt and degraded model canary.
- **Recovery:** Reject unsafe output, redact evidence and restore the previous model version.
- **Acceptance evidence:** Policy decision, redacted trace, cohort eval and incident timeline support closure.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [03/041](../../../exercises/03-principal-ai-systems-llmops/041-structured-outputs-and-validation/README.md) · [03/043](../../../exercises/03-principal-ai-systems-llmops/043-moderation-and-content-policies/README.md) · [03/046](../../../exercises/03-principal-ai-systems-llmops/046-llm-observability-and-tracing/README.md) · [03/047](../../../exercises/03-principal-ai-systems-llmops/047-quality-drift-detection/README.md) · [03/048](../../../exercises/03-principal-ai-systems-llmops/048-progressive-model-rollout/README.md) · [03/049](../../../exercises/03-principal-ai-systems-llmops/049-ai-incident-response/README.md).

[Global milestone](../../milestones/05-recovery-and-governance.md) · [Area](../README.md) · [App index](../../README.md)
