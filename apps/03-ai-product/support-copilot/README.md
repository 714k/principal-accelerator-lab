# Support Copilot

**Area:** AI Product Engineering · **Milestone:** 04 · **Status:** scaffolded

Grounded support answers with citations, abstention and cost controls.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3304 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Answer from authorized sources and display source spans.
2. Abstain or escalate when evidence is missing or contradictory.
3. Measure grounding, latency and token cost across Support cohorts.

- **Failure to inject:** Inject an unsupported answer, prompt injection and stale citation.
- **Recovery:** Block the unsafe answer and provide a grounded or abstaining response.
- **Acceptance evidence:** Citation and grounding checks pass with no unauthorized tool call.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [03/031](../../../exercises/03-principal-ai-systems-llmops/031-answer-citations-and-provenance/README.md) · [03/032](../../../exercises/03-principal-ai-systems-llmops/032-rag-retrieval-evaluation/README.md) · [03/033](../../../exercises/03-principal-ai-systems-llmops/033-rag-grounding-evaluation/README.md) · [03/034](../../../exercises/03-principal-ai-systems-llmops/034-prompt-injection-defense/README.md) · [03/038](../../../exercises/03-principal-ai-systems-llmops/038-token-and-cost-budgets/README.md) · [03/039](../../../exercises/03-principal-ai-systems-llmops/039-llm-latency-budgets/README.md).

[Global milestone](../../milestones/04-retrieval-and-isolation.md) · [Area](../README.md) · [App index](../../README.md)
