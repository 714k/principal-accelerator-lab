# 033. Offline design and synchronization — TypeScript / Node.js

- **Category:** 02-principal-frontend-architecture
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design a model for local data, expiration, and conflict resolution as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Merge offline patches only when their individual fields have not changed since the client’s base revision.

## Purpose and rationale

- **Purpose:** Merge offline patches only when their individual fields have not changed since the client’s base revision.
- **Why it matters:** Offline edits need field-level conflict checks so one stale patch cannot overwrite a newer change.

## Expected output

| Scenario | Expected result |
| --- | --- |
| nonoverlapping merge | `{"revision":3,"fields":{"name":"B","city":"Y"},"conflicts":[]}` |
| overlapping conflict | `{"revision":2,"fields":{"name":"B","city":"X"},"conflicts":["name"]}` |
| recovery refreshed base | `{"revision":3,"fields":{"name":"C","city":"X"},"conflicts":[]}` |
| no queued edits | `{"revision":1,"fields":{"name":"A","city":"X"},"conflicts":[]}` |

The demonstration prints these modeled results; `npm test -- 033` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Tools

- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 033`, `npm test -- 033`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Execution model:** local TypeScript and Node.js; no external service is required for the supplied scenarios.
- **Shared helpers:** `shared/scenarios.ts`.

## Files and setup

Read [lab.ts](lab.ts) for the typed implementation and [fixtures.ts](fixtures.ts) for exact inputs and independent expected outputs. [demo.ts](demo.ts) executes every scenario; [lab.test.ts](lab.test.ts) asserts outputs, expected rejections and preservation of caller-owned input. Runtime code uses Node built-ins; no Python, external account or API key is needed.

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
npm run lab -- 033
npm test -- 033
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Persist an operation queue with stable IDs and deduplicate reconnect replays.
2. Test both arrival orders, overlapping edits and deleted fields; expose explicit conflict resolution instead of silently replacing whole records.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 033-offline-design-and-synchronization/evidence
npm run lab -- 033 2>&1 | tee 033-offline-design-and-synchronization/evidence/scenarios.txt
npm test -- 033 2>&1 | tee 033-offline-design-and-synchronization/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This Node.js lab exercises frontend contracts and state without a browser. It does not measure real rendering, accessibility or Core Web Vitals; add browser evidence in the implementation tasks.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/02-principal-frontend-architecture/033-offline-design-and-synchronization/README.md)
