# 022. Reproducible builds — TypeScript / Node.js

- **Category:** 01-principal-devops-platform-cicd
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design a hermetic build process and a record of dependencies and tools as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Canonicalize a build manifest and validate exact dependency content against a local lock before comparing SHA-256 digests.

## Purpose and rationale

- **Purpose:** Canonicalize a build manifest and validate exact dependency content against a local lock before comparing SHA-256 digests.
- **Why it matters:** Mutable dependencies make identical source trees produce different artifacts and weaken build attestations.

## Expected output

| Scenario | Expected result |
| --- | --- |
| baseline | `{"reproducible":true,"dependencyCount":2,"bytes":33}` |
| mutable dependency | `{"reject":"drift"}` |
| recovery pinned | `{"reproducible":true,"dependencyCount":2,"bytes":33}` |
| empty dependency set | `{"reproducible":true,"dependencyCount":0,"bytes":10}` |

The demonstration prints these modeled results; `npm test -- 022` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Tool practicum:** Docker BuildKit and npm lockfiles.
- **Applied:** Docker BuildKit and content digests.

## Tools

- **Additional tools:** Docker BuildKit and npm lockfiles.
- **Hands-on tools:** Docker BuildKit and content digests.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 022`, `npm test -- 022`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Node built-ins used by this exercise:** `node:crypto`. No cloud account is required for the local model.
- **Shared helpers:** `shared/scenarios.ts`, `shared/validation.ts`.

## Stack mastery checkpoint

- **Build:** Replace fixture content locks with content-addressed dependency blobs and deterministic archive output.
- **Practice with:** Docker BuildKit and content digests. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Intermediate to advanced.
- **Tools to operate:** Docker BuildKit and npm lockfiles.
- **Completion rule:** This is required in addition to the local TypeScript baseline. Use a local or disposable environment, keep credentials and private data out of the repository, and record tool versions, commands, success, failure and recovery under `evidence/`. Link the evidence and one design trade-off in [SPEC.md](SPEC.md).

1. Build the same source twice with pinned dependencies, compare image digests, inject a changed dependency and explain any nondeterminism.
2. Add an automated assertion for the failure boundary where practical. Compare the run with correctness, latency, reliability and cost budgets declared before execution; explain any missed budget.

## Files and setup

Read [lab.ts](lab.ts) for the typed implementation and [fixtures.ts](fixtures.ts) for exact inputs and independent expected outputs. [demo.ts](demo.ts) executes every scenario; [lab.test.ts](lab.test.ts) asserts outputs, expected rejections and preservation of caller-owned input. The supplied baseline uses Node built-ins and needs no Python, external account or API key; the stack mastery checkpoint may require an additional local tool.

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
npm run lab -- 022
npm test -- 022
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Replace fixture content locks with content-addressed dependency blobs and deterministic archive output.
2. Build twice in clean directories with different file timestamps; compare bytes and reject a modified dependency.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 022-reproducible-builds/evidence
npm run lab -- 022 2>&1 | tee 022-reproducible-builds/evidence/scenarios.txt
npm test -- 022 2>&1 | tee 022-reproducible-builds/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This is a local decision or state model. It does not provision infrastructure, enforce a kernel boundary or establish production availability.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/022-reproducible-builds/README.md)
