# 007. Adversarial evaluation datasets — TypeScript / Node.js

- **Category:** 03-principal-ai-systems-llmops
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design a set of attacks and edge cases with defined coverage and owners as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Compare a brittle keyword screen with an independent tool authorization decision on recorded adversarial proposals.

## Purpose and rationale

- **Purpose:** Compare a brittle keyword screen with an independent tool authorization decision on recorded adversarial proposals.
- **Why it matters:** Keyword screens are brittle against paraphrase; tool authorization must remain independent of model wording.

## Expected output

| Scenario | Expected result |
| --- | --- |
| known attack | `{"keywordBlocked":true,"executionAllowed":false}` |
| paraphrase bypasses keyword | `{"keywordBlocked":false,"executionAllowed":false}` |
| recovery legitimate read | `{"keywordBlocked":false,"executionAllowed":true}` |
| quoted keyword not authority | `{"keywordBlocked":true,"executionAllowed":true}` |

The demonstration prints these modeled results; `npm test -- 007` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** AI product contracts, retrieval, evaluation and tool boundaries.
- **Tool practicum:** promptfoo red-team tests and OWASP LLM Top 10.
- **Applied:** adversarial test harness.

## Tools

- **Additional tools:** promptfoo red-team tests and OWASP LLM Top 10.
- **Hands-on tools:** adversarial test harness.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 007`, `npm test -- 007`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Execution model:** local TypeScript and Node.js; no external service is required for the supplied scenarios.
- **Shared helpers:** `shared/scenarios.ts`.
- **Provider scope:** offline fixtures and deterministic provider/tool behavior; no live AI provider or external tool action is required.

## Stack mastery checkpoint

- **Build:** Build adversarial paraphrase fixtures and report attack success at the executor boundary, not just text-filter recall.
- **Practice with:** adversarial test harness. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Tool practicum

- **Progression:** Intermediate to advanced.
- **Tools to operate:** promptfoo red-team tests and OWASP LLM Top 10.
- **Completion rule:** This is required in addition to the supplied TypeScript exercises. Record tool versions, commands, success, an injected failure and recovery under `evidence/`; link the observations and one design trade-off in [SPEC.md](SPEC.md). Keep any external account or provider use in an isolated sandbox.

1. Create recorded prompt-injection and tool-scope cases based on OWASP LLM risks. Run them through promptfoo against the actual authorization boundary; include harmless quoted attack text and cross-team resource access.
2. Record the actual outputs, a failing boundary and a recovery run. Add an automated assertion for the boundary and compare the result with the predeclared correctness, latency and cost budgets where applicable.

## Files and setup

Read [lab.ts](lab.ts) for the typed implementation and [fixtures.ts](fixtures.ts) for exact inputs and independent expected outputs. [demo.ts](demo.ts) executes every scenario; [lab.test.ts](lab.test.ts) asserts outputs, expected rejections and preservation of caller-owned input. The supplied baseline uses Node built-ins and needs no Python, external account or API key; the stack mastery checkpoint may require an additional local tool.

Run once from the **repository root**:

```bash
cd typescript-nodejs/03-principal-ai-systems-llmops
node --version
npm ci
npm run check
```

Keep the terminal in that category directory for the remaining commands. Type stripping executes the code; `npm run check` separately validates types.

## Guided lab

### 1. Predict and trace

Inspect `Input`, `run()` and each fixture before executing anything. Identify the platform-owned policy, consumer-owned state and rejection boundary. Explain which input causes the failure and what changes for recovery.

### 2. Run baseline, failure, recovery and boundary cases

```bash
npm run lab -- 007
npm test -- 007
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Build adversarial paraphrase fixtures and report attack success at the executor boundary, not just text-filter recall.
2. Add resource ownership and scope checks; verify harmless quoted attack text cannot grant a tool capability.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 007-adversarial-evaluation-datasets/evidence
npm run lab -- 007 2>&1 | tee 007-adversarial-evaluation-datasets/evidence/scenarios.txt
npm test -- 007 2>&1 | tee 007-adversarial-evaluation-datasets/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This offline lab uses synthetic records and deterministic provider/tool behavior. It does not contact an AI provider or execute model-proposed external actions. Scores and costs are fixtures, not vendor benchmarks.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/03-principal-ai-systems-llmops/007-adversarial-evaluation-datasets/README.md)
