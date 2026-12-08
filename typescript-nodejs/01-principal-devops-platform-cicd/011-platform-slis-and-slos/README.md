# 011. Platform SLIs and SLOs — TypeScript / Node.js

- **Category:** 01-principal-devops-platform-cicd
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design a contract for indicators and objectives for consumers and the platform as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Calculate an event-based availability SLI per route so healthy bulk traffic cannot hide a failing payment path.

## Purpose and rationale

- **Purpose:** Calculate an event-based availability SLI per route so healthy bulk traffic cannot hide a failing payment path.
- **Why it matters:** Aggregate availability can hide a failing low-volume route, so each consumer route needs its own release signal.

## Expected output

| Scenario | Expected result |
| --- | --- |
| baseline | `{"aggregate":0.95,"routes":[{"route":"checkout","sli":1,"meets":true},{"route":"billing","sli":0.9,"meets":true}],"release":true}` |
| failure hidden by volume | `{"aggregate":0.9,"routes":[{"route":"checkout","sli":0.99,"meets":true},{"route":"billing","sli":0,"meets":false}],"release":false}` |
| recovery | `{"aggregate":1,"routes":[{"route":"billing","sli":1,"meets":true}],"release":true}` |
| invalid denominator | `{"reject":"total"}` |

The demonstration prints these modeled results; `npm test -- 011` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Tools

- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 011`, `npm test -- 011`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Execution model:** local TypeScript and Node.js; no cloud account or external service is required for the supplied scenarios.
- **Shared helpers:** `shared/scenarios.ts`, `shared/validation.ts`.

## Files and setup

Read [lab.ts](lab.ts) for the typed implementation and [fixtures.ts](fixtures.ts) for exact inputs and independent expected outputs. [demo.ts](demo.ts) executes every scenario; [lab.test.ts](lab.test.ts) asserts outputs, expected rejections and preservation of caller-owned input. Runtime code uses Node built-ins; no Python, external account or API key is needed.

Run once from the **repository root**:

```bash
cd typescript-nodejs/01-principal-devops-platform-cicd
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
npm run lab -- 011
npm test -- 011
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Add window boundaries and telemetry freshness; reject overlapping or stale samples.
2. Compare aggregate and per-route gates over two consumers, with a low-volume minimum sample policy.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 011-platform-slis-and-slos/evidence
npm run lab -- 011 2>&1 | tee 011-platform-slis-and-slos/evidence/scenarios.txt
npm test -- 011 2>&1 | tee 011-platform-slis-and-slos/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This is a local decision or state model. It does not provision infrastructure, enforce a kernel boundary or establish production availability.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/011-platform-slis-and-slos/README.md)
