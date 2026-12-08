# 007. AI product and evaluation

- **Track:** Staff stack integration capstone
- **Status:** pending; no implementation or evidence is supplied
- **Prerequisites:** [03/002](../../03-principal-ai-systems-llmops/002-model-gateway/README.md) · [03/003](../../03-principal-ai-systems-llmops/003-model-selection-and-evaluation/README.md) · [03/006](../../03-principal-ai-systems-llmops/006-online-evaluation-and-experimentation/README.md) · [03/039](../../03-principal-ai-systems-llmops/039-llm-latency-budgets/README.md) · [03/041](../../03-principal-ai-systems-llmops/041-structured-outputs-and-validation/README.md) · [03/048](../../03-principal-ai-systems-llmops/048-progressive-model-rollout/README.md)

## Purpose

Compare two live provider adapters and one deterministic fallback as a product experiment with user, quality, latency and cost outcomes.

## Stack

- TypeScript model gateway and provider SDKs
- Python and SQL evaluation
- versioned prompts and structured outputs
- streaming, tools, cache and quotas
- A/B experiment and human review

## Tools

- OpenAI SDK
- Gemini SDK
- Python
- SQL
- user research
- prompt versioning
- structured outputs
- function calling
- streaming
- cancellation
- model caching
- token budgets
- human evaluation
- A/B testing
- product analytics
- NIST AI RMF

Every listed item requires a concrete command or reviewed artifact in [SPEC.md](SPEC.md); naming it is insufficient. Local containers, fixtures and test accounts keep the exercise reproducible. Commands shown below validate the catalog, not your implementation.

## Build

1. Interview two representative users, state a falsifiable product hypothesis, then use isolated capped test accounts for one bounded request per provider; normalize validated output, usage, refusal and error into a versioned adapter contract.
2. Create a frozen labeled eval set and a human-review rubric; compare quality by cohort plus p50/p95 latency, first-token time and cost in Python and SQL.
3. Run a stable A/B assignment with consent and exposure logs; implement structured output, tool call, streaming cancellation, cache and per-team token settlement.

Create the implementation under this exercise directory. Add scripts or a Makefile that a second engineer can run from a fresh checkout. Keep secrets and private data out of the repository.

## Failure and recovery

- **Inject:** Return malformed JSON, an unauthorized tool proposal, a cancelled stream and a cheap model with a critical-cohort regression.
- **Recover:** Reject invalid output, prevent the tool effect, refund cancelled usage and route the cohort to a compatible model under the budget.

## Expected result

Adapter contracts, labeled evals, human judgments, experiment metrics and product/quality/cost decision are reproducible without raw private prompts.

## Verification and evidence

From the repository root, verify the catalog first:

```bash
npm ci
npm run validate
```

Then run the commands you created for this capstone. Save tool versions, exact inputs, commands, observation windows, passing output, failing output and recovery output in an `evidence/` directory. Complete [SPEC.md](SPEC.md) with owners, budgets, alternatives and links to those files. A README or fixture alone does not meet the acceptance criteria.

[Capstone index](../README.md) · [TypeScript track](../../README.md)
