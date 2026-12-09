# 002. Federated application architecture — TypeScript / Node.js

- **Category:** 02-principal-frontend-architecture
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design composition boundaries, ownership, and fallbacks between applications as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Compose asynchronous module loaders with separate failure boundaries so Billing cannot remove a healthy Checkout section.

## Purpose and rationale

- **Purpose:** Compose asynchronous module loaders with separate failure boundaries so Billing cannot remove a healthy Checkout section.
- **Why it matters:** A failed remote module must not remove a healthy section owned by another application.

## Expected output

| Scenario | Expected result |
| --- | --- |
| baseline | `["checkout:ready","billing:ready"]` |
| remote fails | `["checkout:ready","billing:fallback"]` |
| recovery retry | `["billing:ready"]` |
| all fail locally | `["checkout:fallback","billing:fallback"]` |

The demonstration prints these modeled results; `npm test -- 002` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** HTML, CSS, DOM and browser application architecture.
- **Tool practicum:** Webpack Module Federation and Playwright.
- **Applied:** dynamic import and module boundaries.

## Tools

- **Additional tools:** Webpack Module Federation and Playwright.
- **Hands-on tools:** dynamic import and module boundaries.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 002`, `npm test -- 002`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Execution model:** local TypeScript and Node.js; no external service is required for the supplied scenarios.
- **Shared helpers:** `shared/scenarios.ts`.
- **Extension verification:** a browser or assistive-technology check is required where specified in step 3; the supplied Node model alone cannot establish browser behavior.

## Stack mastery checkpoint

- **Build:** Load actual dynamic-import modules and isolate initialization errors and timeouts.
- **Practice with:** dynamic import and module boundaries. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Tool practicum

- **Progression:** Basic.
- **Tools to operate:** Webpack Module Federation and Playwright.
- **Completion rule:** This is required in addition to the supplied TypeScript exercises. Record tool versions, commands, success, an injected failure and recovery under `evidence/`; link the observations and one design trade-off in [SPEC.md](SPEC.md). Keep any external account or provider use in an isolated sandbox.

1. Expose two independently built remotes through Module Federation and load them in a shell. Use Playwright to fail one remote, verify the other remains interactive, then restore the failed remote without redeploying the shell.
2. Record the actual outputs, a failing boundary and a recovery run. Add an automated assertion for the boundary and compare the result with the predeclared correctness, latency and cost budgets where applicable.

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
npm run lab -- 002
npm test -- 002
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Load actual dynamic-import modules and isolate initialization errors and timeouts.
2. Render the shell in a browser, fail one remote and verify the other module’s state and interactions remain intact.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 002-federated-application-architecture/evidence
npm run lab -- 002 2>&1 | tee 002-federated-application-architecture/evidence/scenarios.txt
npm test -- 002 2>&1 | tee 002-federated-application-architecture/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This Node.js lab exercises frontend contracts and state without a browser. It does not measure real rendering, accessibility or Core Web Vitals; add browser evidence in the implementation tasks.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/02-principal-frontend-architecture/002-federated-application-architecture/README.md)
