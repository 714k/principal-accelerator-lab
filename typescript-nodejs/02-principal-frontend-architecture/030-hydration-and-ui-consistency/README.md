# 030. Hydration and UI consistency — TypeScript / Node.js

- **Category:** 02-principal-frontend-architecture
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design a contract for data and deterministic rendering between server and client as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Use the serialized server snapshot for initial binding and apply current client preferences only after hydration.

## Purpose and rationale

- **Purpose:** Use the serialized server snapshot for initial binding and apply current client preferences only after hydration.
- **Why it matters:** Initial client state must match the serialized server snapshot to avoid hydration mismatch.

## Expected output

| Scenario | Expected result |
| --- | --- |
| baseline snapshot | `{"initialMatch":true,"initial":{"time":100,"theme":"light"},"afterEffect":{"time":200,"theme":"dark"}}` |
| hydration mismatch | `{"initialMatch":false,"initial":{"time":200,"theme":"dark"},"afterEffect":{"time":200,"theme":"dark"}}` |
| recovery matching state | `{"initialMatch":true,"initial":{"time":100,"theme":"light"},"afterEffect":{"time":100,"theme":"light"}}` |
| zero timestamp | `{"initialMatch":true,"initial":{"time":0,"theme":"light"},"afterEffect":{"time":200,"theme":"dark"}}` |

The demonstration prints these modeled results; `npm test -- 030` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** HTML, CSS, DOM and browser application architecture.
- **Tool practicum:** React SSR, Playwright and browser console capture.
- **Applied:** React SSR and hydration tests.

## Tools

- **Additional tools:** React SSR, Playwright and browser console capture.
- **Hands-on tools:** React SSR and hydration tests.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 030`, `npm test -- 030`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Execution model:** local TypeScript and Node.js; no external service is required for the supplied scenarios.
- **Shared helpers:** `shared/scenarios.ts`.

## Stack mastery checkpoint

- **Build:** Render and hydrate a real component with injected time/theme snapshots and capture mismatch warnings.
- **Practice with:** React SSR and hydration tests. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Tool practicum

- **Progression:** Intermediate to advanced.
- **Tools to operate:** React SSR, Playwright and browser console capture.
- **Completion rule:** This is required in addition to the local TypeScript baseline. Use a local or disposable environment, keep credentials and private data out of the repository, and record tool versions, commands, success, failure and recovery under `evidence/`. Link the evidence and one design trade-off in [SPEC.md](SPEC.md).

1. Hydrate server output, inject a mismatched value and prove the corrected render has no hydration error or duplicate action.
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
npm run lab -- 030
npm test -- 030
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Render and hydrate a real component with injected time/theme snapshots and capture mismatch warnings.
2. Test locale, time-zone and asynchronous preference changes while preserving focus and user-entered state.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 030-hydration-and-ui-consistency/evidence
npm run lab -- 030 2>&1 | tee 030-hydration-and-ui-consistency/evidence/scenarios.txt
npm test -- 030 2>&1 | tee 030-hydration-and-ui-consistency/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This Node.js lab exercises frontend contracts and state without a browser. It does not measure real rendering, accessibility or Core Web Vitals; add browser evidence in the implementation tasks.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/02-principal-frontend-architecture/030-hydration-and-ui-consistency/README.md)
