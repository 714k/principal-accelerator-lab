# 003. Platform contracts and APIs — TypeScript / Node.js

- **Track:** Principal DevOps, Platform & CI/CD
- **Level:** Principal Engineer
- **Language:** TypeScript, ESM; Node.js 22.18+ (native type stripping)
- **Exercise status:** pending

## Scenario and objective

Billing needs `queueName`; Checkout needs `queueName` and numeric `quota`. A provider can publish syntactically valid JSON that still breaks a consumer. Build a compatibility gate and validate actual responses.

**TypeScript / Node.js focus:** Structural contracts, required versus optional properties, additive evolution and runtime payload checking.

## Purpose and rationale

- **Purpose:** Gate provider contract changes against both consumers and validate the shape of actual responses.
- **Why it matters:** A syntactically valid provider response can still break a deployed consumer when a required field disappears or changes type.

## Expected output

v1 and additive v2 have no compatibility violations. Removing `queueName` reports both consumers. A string quota or missing required field fails payload validation.

The demonstration prints these modeled results; `npm test -- 003` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Platform practicum:** OpenAPI and contract tests; API gateway.
- **Applied:** node:http and contract tests.

## Tools

- **Additional platform tools:** OpenAPI and contract tests; API gateway.
- **Hands-on tools:** node:http and contract tests.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 003`, `npm test -- 003`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Node built-ins used by this exercise:** `node:assert/strict`, `node:test`. No cloud account is required for the local model.

## Stack mastery checkpoint

- **Build:** Expose the provider through a local `node:http` server with `/v1/queues` and `/v2/queues`. Use an ephemeral port in tests and always close the server.
- **Practice with:** node:http and contract tests. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Basic → intermediate.
- **Tools to operate:** OpenAPI and contract tests; API gateway.
- **Completion rule:** This is an additional required extension. The supplied TypeScript baseline and its passing tests do not prove proficiency with these tools. Use a disposable environment, record tool versions, commands, successful output, injected failure and recovery under `evidence/`, and link them in [SPEC.md](SPEC.md).

1. Write an OpenAPI document for `/v1/queues` and `/v2/queues`, including request, response and error schemas. Serve it alongside the local `node:http` adapter.
2. Validate the document and execute both consumer fixtures against the running API with a contract test runner such as Pact or Schemathesis. Include an unknown field and a v2-only consumer requirement as failures.
3. Show the safe release sequence and the provider rollback gate; record the exact schema diff and test result that blocks an unsafe rollback.
4. Put the two HTTP versions behind a local API gateway, reject an unauthenticated request and verify the gateway preserves the provider contract after recovery.

## Files and prerequisites

Start with `lab.ts` (reference baseline), `demo.ts` (reproducible scenario), `lab.test.ts` (automated checks) and [SPEC.md](SPEC.md) (required extensions and evidence). This is a guided lab: run and understand the baseline, then implement the tasks below. Passing the supplied tests does not complete the exercise.

Use Node.js 22.18+ and npm. No Python, Docker or cloud account is required for the supplied baseline. Runtime code uses Node built-ins; the shared development dependencies provide type checking. Run the following setup from the **repository root**, once per track:

```bash
cd typescript-nodejs/01-principal-devops-platform-cicd
node --version
npm ci
npm run check
```

Keep the terminal in `typescript-nodejs/01-principal-devops-platform-cicd/` for all commands below. The evidence examples use Bash in WSL on Windows. The npm commands also run in PowerShell. Native execution strips types; run `npm run check` separately to validate them.

## Guided lab

### 1. Trace the baseline

Open [lab.ts](lab.ts) and [demo.ts](demo.ts) in your editor.

Inspect `compatibility()` separately from `validateResponse()`. The first checks guaranteed provider fields against consumer requirements; the second checks an actual unknown response. Additional fields are allowed.

Before running the scenario, predict the baseline, failure and recovery outputs. Identify which state is shared and which state belongs to a consumer.

### 2. Run and capture observations

```bash
set -o pipefail
mkdir -p 003-platform-contracts-and-apis/evidence
npm run lab -- 003 2>&1 | tee 003-platform-contracts-and-apis/evidence/baseline.txt
npm test -- 003 2>&1 | tee 003-platform-contracts-and-apis/evidence/tests.txt
```

Compare the demonstration with the Expected output section above.

Demonstrations catch expected failures so they can proceed to recovery. Tests assert the rejected behavior; an unexpected test failure exits nonzero. Read the observed output before proceeding.

### 3. Implement the required extensions

1. Expose the provider through a local `node:http` server with `/v1/queues` and `/v2/queues`. Use an ephemeral port in tests and always close the server.
2. Create consumer fixtures for both services and a CLI gate that exits 0 on compatibility, 2 on a contract violation and a distinct nonzero status on unreadable input.
3. Simulate a staged release: serve both versions, migrate Checkout, then roll back the provider. Detect a consumer that starts requiring the v2-only field before claiming rollback is safe.

Extend `lab.ts`, or add focused TypeScript files in this exercise folder. Add tests for the new behavior to `lab.test.ts`; include at least one failing scenario, one boundary condition and recovery. Use temporary directories for filesystem tests and injected clocks for deterministic time boundaries.

### 4. Measure and evaluate

Run 100 local requests per version, recording status codes and p95 latency. Require zero contract failures for compatible fixtures; set a latency threshold before execution.

Compare these alternatives: Consumer-driven contracts versus provider schema validation alone; parallel endpoints versus an in-place breaking change. Explain the selected design using the observed data, and identify its owner and operational cost.

### 5. Verify and record the decision

```bash
npm run check
npm test -- 003
npm run lab -- 003
```

Complete the acceptance matrix and ADR in [SPEC.md](SPEC.md), linking actual evidence. Set this exercise's row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after every required extension and criterion has evidence. The original track has a separate tracker.

## Limits and reruns

The starter supports flat primitive fields only. It does not implement HTTP, JSON Schema, nested compatibility, authentication or a registry. An old contract is safe to restore only while consumers still accept it.

Each baseline demonstration starts with fresh state; exercise 006 also removes its temporary backup directory. Save previous evidence under a different name before repeating the capture commands. Keep new persistent adapters scoped to this exercise.

If `node` cannot execute a `.ts` file, verify Node is at least 22.18. If the compiler or Node typings are missing, rerun `npm ci` from the track root. An unknown exercise number returns exit status 2.

[Track index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/003-platform-contracts-and-apis/README.md)
