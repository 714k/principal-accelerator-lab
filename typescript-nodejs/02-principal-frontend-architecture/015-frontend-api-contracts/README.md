# 015. Frontend API contracts — TypeScript / Node.js

- **Category:** 02-principal-frontend-architecture
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design versioned schemas for client requests, responses, and errors as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Adapt a backend status enum into explicit UI states without interpreting unknown future values as success.

## Purpose and rationale

- **Purpose:** Adapt a backend status enum into explicit UI states without interpreting unknown future values as success.
- **Why it matters:** An unknown backend enum value should not be interpreted as a successful user-facing state.

## Expected output

| Scenario | Expected result |
| --- | --- |
| baseline | `{"state":"success","canRetry":false}` |
| unknown future enum | `{"state":"unavailable","canRetry":false}` |
| recovery known failure | `{"state":"error","canRetry":true}` |
| malformed value | `{"state":"unavailable","canRetry":false}` |

The demonstration prints these modeled results; `npm test -- 015` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** HTML, CSS, DOM and browser application architecture.
- **Tool practicum:** OpenAPI, JSON Schema and Playwright; Postman or Insomnia.
- **Applied:** node:http and response schema validation.

## Tools

- **Additional tools:** OpenAPI, JSON Schema and Playwright; Postman or Insomnia.
- **Hands-on tools:** node:http and response schema validation.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 015`, `npm test -- 015`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Execution model:** local TypeScript and Node.js; no external service is required for the supplied scenarios.
- **Shared helpers:** `shared/scenarios.ts`.
- **Extension verification:** a browser or assistive-technology check is required where specified in step 3; the supplied Node model alone cannot establish browser behavior.

## Stack mastery checkpoint

- **Build:** Validate complete HTTP payloads and add a telemetry event for unknown enum values without logging personal data.
- **Practice with:** node:http and response schema validation. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Tool practicum

- **Progression:** Intermediate.
- **Tools to operate:** OpenAPI, JSON Schema and Playwright; Postman or Insomnia.
- **Completion rule:** This is required in addition to the local TypeScript baseline. Use a local or disposable environment, keep credentials and private data out of the repository, and record tool versions, commands, success, failure and recovery under `evidence/`. Link the evidence and one design trade-off in [SPEC.md](SPEC.md).

1. Validate browser API responses against a versioned schema, inject a removed field and block the affected consumer before rollout.
2. Add an automated assertion for the failure boundary where practical. Compare the run with correctness, latency, reliability and cost budgets declared before execution; explain any missed budget.
3. Run saved requests for both API versions in Postman or Insomnia; inject a removed field and export the failing and recovered contract responses.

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
npm run lab -- 015
npm test -- 015
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Validate complete HTTP payloads and add a telemetry event for unknown enum values without logging personal data.
2. Render the states in a browser and test additive backend evolution, rollback and keyboard-accessible recovery.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 015-frontend-api-contracts/evidence
npm run lab -- 015 2>&1 | tee 015-frontend-api-contracts/evidence/scenarios.txt
npm test -- 015 2>&1 | tee 015-frontend-api-contracts/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This Node.js lab exercises frontend contracts and state without a browser. It does not measure real rendering, accessibility or Core Web Vitals; add browser evidence in the implementation tasks.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/02-principal-frontend-architecture/015-frontend-api-contracts/README.md)
