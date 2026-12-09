# 001. Internal platform as a product — TypeScript / Node.js

- **Track:** Principal DevOps, Platform & CI/CD
- **Level:** Principal Engineer
- **Language:** TypeScript, ESM; Node.js 22.18+ (native type stripping)
- **Exercise status:** in_progress (local lab done; platform tool practicum open)

## Scenario and objective

Checkout (team-a) requires queue contract v2 while Billing (team-b) remains on v1. Build a self-service provisioning capability with ownership checks, version coexistence and idempotent updates.

**TypeScript / Node.js focus:** Unknown inputs, runtime validation, discriminated versions, immutable records and idempotency.

## Purpose and rationale

- **Purpose:** Build a self-service queue provisioning contract that lets Checkout use v2 while Billing remains on v1, with ownership and idempotency checks.
- **Why it matters:** Independent consumer upgrades need ownership checks so one team cannot change another team's queue contract.

## Expected output

Two inventory entries; repeating Billing returns `unchanged`; migrating Billing adds its dead-letter queue; rollback restores its v1 record without altering Checkout. v3 is rejected.

The demonstration prints these modeled results; `npm test -- 001` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Platform practicum:** Git and Backstage.
- **Applied:** Node.js fs APIs.

## Tools

- **Additional platform tools:** Git and Backstage.
- **Hands-on tools:** Node.js fs APIs.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 001`, `npm test -- 001`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [adapter.ts](adapter.ts), [benchmark.ts](benchmark.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Node built-ins used by this exercise:** `node:assert/strict`, `node:crypto`, `node:fs/promises`, `node:os`, `node:path`, `node:perf_hooks`, `node:test`. No cloud account is required for the local model.

## Stack mastery checkpoint

- **Build:** Add a JSON-file adapter around `provision()`: load an inventory, validate the request, write to a temporary file and rename it only on success. Add tests using temporary directories; do not overwrite your evidence.
- **Practice with:** Node.js fs APIs. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Basic.
- **Tools to operate:** Git and Backstage.
- **Completion rule:** This is an additional required extension. The supplied TypeScript baseline and its passing tests do not prove proficiency with these tools. Use a disposable environment, record tool versions, commands, successful output, injected failure and recovery under `evidence/`, and link them in [SPEC.md](SPEC.md).

1. Create a Backstage `catalog-info.yaml` for the Checkout and Billing services with owners, lifecycle, system and dependency links. Keep the existing queue contract versions visible in metadata or documentation.
2. Use Git to stage only the catalog and related configuration, inspect the diff, and validate that both entities load in a local Backstage catalog. Reject a missing owner or a reference to an unknown system.
3. Record the catalog validation, the rejected record, the corrected record and a review note explaining which team may change each field. Preserve the already completed local adapter evidence.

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

Follow `provision()` from validation to inventory replacement. Compare v1 and v2 output fields. The `team` field is a trusted simulator input; a real adapter must derive identity from authentication.

Before running the scenario, predict the baseline, failure and recovery outputs. Identify which state is shared and which state belongs to a consumer.

### 2. Run and capture observations

```bash
set -o pipefail
mkdir -p 001-internal-platform-as-a-product/evidence
npm run lab -- 001 2>&1 | tee 001-internal-platform-as-a-product/evidence/baseline.txt
npm test -- 001 2>&1 | tee 001-internal-platform-as-a-product/evidence/tests.txt
```

Compare the demonstration with the Expected output section above.

Demonstrations catch expected failures so they can proceed to recovery. Tests assert the rejected behavior; an unexpected test failure exits nonzero. Read the observed output before proceeding.

### 3. Implement the required extensions

1. Add a JSON-file adapter around `provision()`: load an inventory, validate the request, write to a temporary file and rename it only on success. Add tests using temporary directories; do not overwrite your evidence.
2. Add a quota exception with service, version, approved maximum, approver, reason and expiration. Inject a clock; reject the exception at and after its expiration. Validate ownership even when an exception exists.
3. Compare desired and observed inventory and report missing queues, unexpected queues and changed quotas. Exercise a v1/v2 migration with probes for both consumers before and after each step.

Extend `lab.ts`, or add focused TypeScript files in this exercise folder. Add tests for the new behavior to `lab.test.ts`; include at least one failing scenario, one boundary condition and recovery. Use temporary directories for filesystem tests and injected clocks for deterministic time boundaries.

### 4. Measure and evaluate

Use a batch of 100 local adapter requests. Record p50/p95 duration, errors, inventory size and writes per request. Set a local p95 budget before the run; label it adapter latency, not cloud provisioning time.

Compare these alternatives: A shared v2-only contract versus explicit v1/v2 coexistence; file serialization versus a transactional inventory. Explain the selected design using the observed data, and identify its owner and operational cost.

### 5. Verify and record the decision

```bash
npm run check
npm test -- 001
npm run lab -- 001
```

Complete the acceptance matrix and ADR in [SPEC.md](SPEC.md), linking actual evidence. Set this exercise's row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after every required extension and criterion has evidence. The original track has a separate tracker.

## Limits and reruns

The supplied inventory exists in memory. It does not create queues, authenticate callers, serialize concurrent file writers or measure time to production.

Each baseline demonstration starts with fresh state; exercise 006 also removes its temporary backup directory. Save previous evidence under a different name before repeating the capture commands. Keep new persistent adapters scoped to this exercise.

If `node` cannot execute a `.ts` file, verify Node is at least 22.18. If the compiler or Node typings are missing, rerun `npm ci` from the track root. An unknown exercise number returns exit status 2.

[Track index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/001-internal-platform-as-a-product/README.md)
