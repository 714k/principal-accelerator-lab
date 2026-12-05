# 014. Content governance and UX writing — TypeScript / Node.js

- **Category:** 02-principal-frontend-architecture
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design content schemas, ownership, and message validation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Validate a plain-text CMS contract and retain the last valid copy when translations or markup violate the contract.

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
npm run lab -- 014
npm test -- 014
```

| Scenario | Expected result |
| --- | --- |
| baseline | `{"accepted":true,"invalid":[],"content":{"en":"Pay","es":"Pagar"}}` |
| markup denied | `{"accepted":false,"invalid":["en"],"content":{"en":"Save","es":"Guardar"}}` |
| recovery previous content | `{"accepted":true,"invalid":[],"content":{"en":"Save","es":"Guardar"}}` |
| missing locale | `{"accepted":false,"invalid":["es"],"content":{"en":"Save","es":"Guardar"}}` |

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Render accepted values with textContent in a browser and test synthetic markup without executing it.
2. Add content versions, approval metadata and atomic locale-set rollout; verify rollback restores all required languages.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 014-content-governance-and-ux-writing/evidence
npm run lab -- 014 2>&1 | tee 014-content-governance-and-ux-writing/evidence/scenarios.txt
npm test -- 014 2>&1 | tee 014-content-governance-and-ux-writing/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This Node.js lab exercises frontend contracts and state without a browser. It does not measure real rendering, accessibility or Core Web Vitals; add browser evidence in the implementation tasks.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/02-principal-frontend-architecture/014-content-governance-and-ux-writing/README.md)
