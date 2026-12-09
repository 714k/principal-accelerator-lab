# Eval Studio

**Area:** AI Product Engineering · **Milestone:** 01 · **Status:** scaffolded

Offline model and prompt comparison for Support and Sales.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3301 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Register a versioned prompt, data set and recorded model output.
2. Evaluate quality, latency and cost by cohort.
3. Gate a model or prompt promotion on predeclared thresholds.

- **Failure to inject:** Introduce a Support regression hidden by aggregate improvement.
- **Recovery:** Keep the previous version active and rerun the corrected candidate on identical cases.
- **Acceptance evidence:** Frozen input manifest, cohort scores and a rejected then accepted promotion decision.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [03/001](../../../exercises/03-principal-ai-systems-llmops/001-multi-team-ai-platform/README.md) · [03/002](../../../exercises/03-principal-ai-systems-llmops/002-model-gateway/README.md) · [03/003](../../../exercises/03-principal-ai-systems-llmops/003-model-selection-and-evaluation/README.md) · [03/004](../../../exercises/03-principal-ai-systems-llmops/004-prompt-versioning/README.md) · [03/005](../../../exercises/03-principal-ai-systems-llmops/005-reproducible-offline-evaluation/README.md) · [03/006](../../../exercises/03-principal-ai-systems-llmops/006-online-evaluation-and-experimentation/README.md).

[Global milestone](../../milestones/01-foundations.md) · [Area](../README.md) · [App index](../../README.md)
