# 035. Data protection in prompts — TypeScript / Node.js

- **Category:** 03-principal-ai-systems-llmops
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design classification, minimization, and redaction of data sent to models as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Allowlist the minimal task field and redact known synthetic secret/email patterns before constructing a provider payload.

## Purpose and rationale

- **Purpose:** Allowlist the minimal task field and redact known synthetic secret/email patterns before constructing a provider payload.
- **Why it matters:** Provider payloads should include only needed fields and redact known secrets before submission.

## Expected output

| Scenario | Expected result |
| --- | --- |
| baseline minimized | `{"question":"Use [redacted] for refund"}` |
| email inside question | `{"question":"Ask [email]"}` |
| recovery clean question | `{"question":"refund policy?"}` |
| missing task | `{"reject":"Missing question"}` |

The demonstration prints these modeled results; `npm test -- 035` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** AI product contracts, retrieval, evaluation and tool boundaries.
- **Tool practicum:** PII redaction and allowlisted telemetry.
- **Applied:** PII redaction and allowlisted payloads.

## Tools

- **Additional tools:** PII redaction and allowlisted telemetry.
- **Hands-on tools:** PII redaction and allowlisted payloads.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 035`, `npm test -- 035`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Execution model:** local TypeScript and Node.js; no external service is required for the supplied scenarios.
- **Shared helpers:** `shared/scenarios.ts`, `shared/validation.ts`.
- **Provider scope:** offline fixtures and deterministic provider/tool behavior; no live AI provider or external tool action is required.

## Stack mastery checkpoint

- **Build:** Add data-classification rules, approved fields and a no-raw-input logging sink with negative tests.
- **Practice with:** PII redaction and allowlisted payloads. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Tool practicum

- **Progression:** Advanced.
- **Tools to operate:** PII redaction and allowlisted telemetry.
- **Completion rule:** This is required in addition to the local TypeScript baseline. Use a local or disposable environment, keep credentials and private data out of the repository, and record tool versions, commands, success, failure and recovery under `evidence/`. Link the evidence and one design trade-off in [SPEC.md](SPEC.md).

1. Inject personal data into a prompt and tool result, verify redaction before provider and logs, then confirm useful nonprivate diagnostics remain.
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
npm run lab -- 035
npm test -- 035
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Add data-classification rules, approved fields and a no-raw-input logging sink with negative tests.
2. Evaluate false negatives using synthetic formats; document that regex redaction is incomplete and enforce privacy routing independently.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 035-prompt-data-protection/evidence
npm run lab -- 035 2>&1 | tee 035-prompt-data-protection/evidence/scenarios.txt
npm test -- 035 2>&1 | tee 035-prompt-data-protection/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This offline lab uses synthetic records and deterministic provider/tool behavior. It does not contact an AI provider or execute model-proposed external actions. Scores and costs are fixtures, not vendor benchmarks.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/03-principal-ai-systems-llmops/035-prompt-data-protection/README.md)
