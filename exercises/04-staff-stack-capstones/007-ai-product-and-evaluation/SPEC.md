# 007. AI product and evaluation — acceptance record

**Status:** open. Fill this record with observed evidence; do not copy expected text as a result.

## Required-tool evidence

Record a version and command for software; for a skill such as review or mentoring, link the reviewed artifact and participant feedback. Mark a row done only after inspecting the actual output.

| Tool or skill | Command or reviewed artifact | Observed result / evidence | Status |
| --- | --- | --- | --- |
| OpenAI SDK | pending | pending | open |
| Gemini SDK | pending | pending | open |
| Python | pending | pending | open |
| SQL | pending | pending | open |
| user research | pending | pending | open |
| prompt versioning | pending | pending | open |
| structured outputs | pending | pending | open |
| function calling | pending | pending | open |
| streaming | pending | pending | open |
| cancellation | pending | pending | open |
| model caching | pending | pending | open |
| token budgets | pending | pending | open |
| human evaluation | pending | pending | open |
| A/B testing | pending | pending | open |
| product analytics | pending | pending | open |
| NIST AI RMF | pending | pending | open |

## Acceptance matrix

| Criterion | Command and observed result | Evidence | Status |
| --- | --- | --- | --- |
| Every required tool was exercised at its stated boundary; versions recorded. | pending | pending | open |
| Build tasks run from a fresh checkout with documented setup. | pending | pending | open |
| Injected failure is detected without crossing an ownership, security or data boundary. | pending | pending | open |
| Recovery passes the same workload and retains compatible consumer behavior. | pending | pending | open |
| Numeric correctness, latency, error and cost budgets have units and observation windows. | pending | pending | open |
| Owners, alternatives, rollout, rollback and residual risks are reviewed. | pending | pending | open |

## Decision log

- Environment and tool versions: pending.
- Date, participants and owners: pending.
- Inputs, commands and observation windows: pending.
- Baseline and expected result: Adapter contracts, labeled evals, human judgments, experiment metrics and product/quality/cost decision are reproducible without raw private prompts.
- Injected failure and blast radius: Return malformed JSON, an unauthorized tool proposal, a cancelled stream and a cheap model with a critical-cohort regression.
- Recovery and rollback trigger: Reject invalid output, prevent the tool effect, refund cancelled usage and route the cohort to a compatible model under the budget.
- Measured budgets and trade-offs: pending.
- Decision, limitations and follow-up: pending.

[Exercise](README.md)
