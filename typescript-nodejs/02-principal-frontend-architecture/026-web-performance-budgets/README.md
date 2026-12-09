# 026. Web performance budgets — TypeScript / Node.js

- **Category:** 02-principal-frontend-architecture
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design budgets for loading, interaction, and page weight per route and device as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Measure actual UTF-8 fixture bytes per route and reject a route-specific transfer-budget regression.

## Purpose and rationale

- **Purpose:** Measure actual UTF-8 fixture bytes per route and reject a route-specific transfer-budget regression.
- **Why it matters:** A shared byte budget can hide a route-specific regression, especially when UTF-8 text uses multiple bytes.

## Expected output

| Scenario | Expected result |
| --- | --- |
| baseline | `[{"route":"checkout","bytes":5,"pass":true},{"route":"billing","bytes":2,"pass":true}]` |
| route regression | `[{"route":"checkout","bytes":8,"pass":false}]` |
| recovery smaller asset | `[{"route":"checkout","bytes":2,"pass":true}]` |
| multibyte boundary | `[{"route":"billing","bytes":2,"pass":false}]` |

The demonstration prints these modeled results; `npm test -- 026` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** HTML, CSS, DOM and browser application architecture.
- **Tool practicum:** Vite bundle analyzer and Lighthouse.
- **Applied:** Vite bundle analysis and Lighthouse.

## Tools

- **Additional tools:** Vite bundle analyzer and Lighthouse.
- **Hands-on tools:** Vite bundle analysis and Lighthouse.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 026`, `npm test -- 026`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Execution model:** local TypeScript and Node.js; no external service is required for the supplied scenarios.
- **Shared helpers:** `shared/scenarios.ts`, `shared/validation.ts`.

## Stack mastery checkpoint

- **Build:** Build and measure real compressed bundles, separating transfer bytes from parsed/executed bytes.
- **Practice with:** Vite bundle analysis and Lighthouse. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Tool practicum

- **Progression:** Intermediate to advanced.
- **Tools to operate:** Vite bundle analyzer and Lighthouse.
- **Completion rule:** This is required in addition to the local TypeScript baseline. Use a local or disposable environment, keep credentials and private data out of the repository, and record tool versions, commands, success, failure and recovery under `evidence/`. Link the evidence and one design trade-off in [SPEC.md](SPEC.md).

1. Set a bundle budget, inject an oversized dependency and show the build or performance gate fails before release.
2. Add an automated assertion for the failure boundary where practical. Compare the run with correctness, latency, reliability and cost budgets declared before execution; explain any missed budget.

## Files and setup

Read [lab.ts](lab.ts) for the typed implementation and [fixtures.ts](fixtures.ts) for exact inputs and independent expected outputs. [demo.ts](demo.ts) executes every scenario; [lab.test.ts](lab.test.ts) asserts outputs, expected rejections and preservation of caller-owned input. The supplied baseline uses Node built-ins and needs no Python, external account or API key; the stack mastery checkpoint may require an additional local tool.

Run once from the **repository root**:

```bash
cd typescript-nodejs/02-principal-frontend-architecture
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
npm run lab -- 026
npm test -- 026
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Build and measure real compressed bundles, separating transfer bytes from parsed/executed bytes.
2. Add route budgets to CI and demonstrate a lazy-loading recovery that does not move excessive cost to another critical route.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 026-web-performance-budgets/evidence
npm run lab -- 026 2>&1 | tee 026-web-performance-budgets/evidence/scenarios.txt
npm test -- 026 2>&1 | tee 026-web-performance-budgets/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This Node.js lab exercises frontend contracts and state without a browser. It does not measure real rendering, accessibility or Core Web Vitals; add browser evidence in the implementation tasks.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/02-principal-frontend-architecture/026-web-performance-budgets/README.md)
