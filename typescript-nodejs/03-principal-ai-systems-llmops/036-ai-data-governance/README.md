# 036. AI data governance — TypeScript / Node.js

- **Category:** 03-principal-ai-systems-llmops
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design lineage, consent, retention, and ownership for training and evaluation data as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Traverse source-to-artifact lineage and invalidate every derived dataset, evaluation and report affected by authorization revocation.

## Purpose and rationale

- **Purpose:** Traverse source-to-artifact lineage and invalidate every derived dataset, evaluation and report affected by authorization revocation.
- **Why it matters:** Revoking a source's authorization must cascade through every derived artifact that depends on it.

## Expected output

| Scenario | Expected result |
| --- | --- |
| baseline revocation cascade | `{"invalidated":["dashboard","dataset","evaluation","source-a"],"usable":["source-b"]}` |
| both sources revoked | `{"invalidated":["dashboard","dataset","evaluation","source-a","source-b"],"usable":[]}` |
| recovery no revoked sources | `{"invalidated":[],"usable":["dashboard","dataset","evaluation","source-a","source-b"]}` |
| repeated revocation | `{"invalidated":["dashboard","dataset","evaluation","source-a"],"usable":["source-b"]}` |

The demonstration prints these modeled results; `npm test -- 036` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** AI product contracts, retrieval, evaluation and tool boundaries.
- **Tool practicum:** PostgreSQL lineage tables and object storage.
- **Applied:** SQL lineage DAG.

## Tools

- **Additional tools:** PostgreSQL lineage tables and object storage.
- **Hands-on tools:** SQL lineage DAG.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 036`, `npm test -- 036`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Execution model:** local TypeScript and Node.js; no external service is required for the supplied scenarios.
- **Shared helpers:** `shared/scenarios.ts`.
- **Provider scope:** offline fixtures and deterministic provider/tool behavior; no live AI provider or external tool action is required.

## Stack mastery checkpoint

- **Build:** Persist a lineage DAG and content revisions, blocking use of stale descendants until rebuilt from allowed sources.
- **Practice with:** SQL lineage DAG. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Tool practicum

- **Progression:** Advanced.
- **Tools to operate:** PostgreSQL lineage tables and object storage.
- **Completion rule:** This is required in addition to the local TypeScript baseline. Use a local or disposable environment, keep credentials and private data out of the repository, and record tool versions, commands, success, failure and recovery under `evidence/`. Link the evidence and one design trade-off in [SPEC.md](SPEC.md).

1. Trace an answer to document, model and policy versions, revoke a source and verify derived records are removed or blocked.
2. Add an automated assertion for the failure boundary where practical. Compare the run with correctness, latency, reliability and cost budgets declared before execution; explain any missed budget.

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
npm run lab -- 036
npm test -- 036
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Persist a lineage DAG and content revisions, blocking use of stale descendants until rebuilt from allowed sources.
2. Handle cycles, missing sources and deletion requests; verify a rebuilt evaluation references only authorized inputs.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 036-ai-data-governance/evidence
npm run lab -- 036 2>&1 | tee 036-ai-data-governance/evidence/scenarios.txt
npm test -- 036 2>&1 | tee 036-ai-data-governance/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This offline lab uses synthetic records and deterministic provider/tool behavior. It does not contact an AI provider or execute model-proposed external actions. Scores and costs are fixtures, not vendor benchmarks.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/03-principal-ai-systems-llmops/036-ai-data-governance/README.md)
