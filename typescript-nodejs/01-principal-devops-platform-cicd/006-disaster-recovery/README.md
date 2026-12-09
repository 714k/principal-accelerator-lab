# 006. Disaster recovery — TypeScript / Node.js

- **Track:** Principal DevOps, Platform & CI/CD
- **Level:** Principal Engineer
- **Language:** TypeScript, ESM; Node.js 22.18+ (native type stripping)
- **Exercise status:** pending

## Scenario and objective

Recover Checkout and Billing records from a snapshot when primary deployment credentials are unavailable. Validate integrity and freshness, then start dependencies before consumers.

**TypeScript / Node.js focus:** Node filesystem APIs, SHA-256 integrity checks, runtime validation, dependency graphs and topological traversal.

## Purpose and rationale

- **Purpose:** Restore two consumers from an integrity-checked, fresh snapshot in dependency order.
- **Why it matters:** A restore is useful only if its data is intact, fresh enough, and started in dependency order.

## Expected output

Both records are restored, database appears before either consumer and backup age is 500 model milliseconds. A changed payload fails checksum validation.

The demonstration prints these modeled results; `npm test -- 006` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Platform practicum:** PostgreSQL, pg_dump/pg_restore and Docker Compose.
- **Applied:** Node.js fs and crypto APIs.

## Tools

- **Additional platform tools:** PostgreSQL, pg_dump/pg_restore and Docker Compose.
- **Hands-on tools:** Node.js fs and crypto APIs.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 006`, `npm test -- 006`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Node built-ins used by this exercise:** `node:assert/strict`, `node:crypto`, `node:fs/promises`, `node:os`, `node:path`, `node:test`. No cloud account is required for the local model.

## Stack mastery checkpoint

- **Build:** Write separate primary and recovery adapters. Remove access to the primary adapter before restoration and prove recovery uses only the snapshot and independent recovery credentials.
- **Practice with:** Node.js fs and crypto APIs. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Intermediate.
- **Tools to operate:** PostgreSQL, pg_dump/pg_restore and Docker Compose.
- **Completion rule:** This is an additional required extension. The supplied TypeScript baseline and its passing tests do not prove proficiency with these tools. Use a disposable environment, record tool versions, commands, successful output, injected failure and recovery under `evidence/`, and link them in [SPEC.md](SPEC.md).

1. Run independent primary and recovery PostgreSQL containers with Docker Compose. Seed two consumer records and make a versioned backup with `pg_dump` plus a checksum manifest.
2. Stop or disconnect the primary before restoring into the recovery database with `pg_restore`. Prove the recovery credentials cannot read the primary and compare record counts and digests.
3. Corrupt a copy of the backup and show that verification stops before replacement. Restore the valid backup, probe both consumers, and record measured recovery time and data loss.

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

Inspect `backup()`, `restore()` and `startupOrder()`. The demo writes a real temporary backup file, reads it independently and deletes its temporary directory in `finally`. The manifest timestamp uses a model clock.

Before running the scenario, predict the baseline, failure and recovery outputs. Identify which state is shared and which state belongs to a consumer.

### 2. Run and capture observations

```bash
set -o pipefail
mkdir -p 006-disaster-recovery/evidence
npm run lab -- 006 2>&1 | tee 006-disaster-recovery/evidence/baseline.txt
npm test -- 006 2>&1 | tee 006-disaster-recovery/evidence/tests.txt
```

Compare the demonstration with the Expected output section above.

Demonstrations catch expected failures so they can proceed to recovery. Tests assert the rejected behavior; an unexpected test failure exits nonzero. Read the observed output before proceeding.

### 3. Implement the required extensions

1. Write separate primary and recovery adapters. Remove access to the primary adapter before restoration and prove recovery uses only the snapshot and independent recovery credentials.
2. Persist a manifest with schema version, record count, timestamp and digest. Validate it before an atomic replacement of the recovery inventory; a failed restore must leave the previous inventory intact.
3. Add an asynchronous startup coordinator that waits for dependency readiness. Inject a database startup failure, fix it and repeat recovery without duplicated records.

Extend `lab.ts`, or add focused TypeScript files in this exercise folder. Add tests for the new behavior to `lab.test.ts`; include at least one failing scenario, one boundary condition and recovery. Use temporary directories for filesystem tests and injected clocks for deterministic time boundaries.

### 4. Measure and evaluate

Set a 1,000 model-ms maximum backup age for the supplied scenario. Measure real local restore duration separately and define an RTO before the extended drill. Report restored count and integrity failures.

Compare these alternatives: Full snapshots versus an append-only replay log; integrity hashes versus authenticated signed manifests. Explain the selected design using the observed data, and identify its owner and operational cost.

### 5. Verify and record the decision

```bash
npm run check
npm test -- 006
npm run lab -- 006
```

Complete the acceptance matrix and ADR in [SPEC.md](SPEC.md), linking actual evidence. Set this exercise's row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after every required extension and criterion has evidence. The original track has a separate tracker.

## Limits and reruns

The snapshot is JSON, not a transactionally consistent live database backup. SHA-256 detects accidental changes only when the expected digest is trusted; it does not authenticate the manifest. Backup age is only a recovery-point proxy.

Each baseline demonstration starts with fresh state; exercise 006 also removes its temporary backup directory. Save previous evidence under a different name before repeating the capture commands. Keep new persistent adapters scoped to this exercise.

If `node` cannot execute a `.ts` file, verify Node is at least 22.18. If the compiler or Node typings are missing, rerun `npm ci` from the track root. An unknown exercise number returns exit status 2.

[Track index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/006-disaster-recovery/README.md)
