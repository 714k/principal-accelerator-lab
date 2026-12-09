# 005. Multi-region architecture — TypeScript / Node.js

- **Track:** Principal DevOps, Platform & CI/CD
- **Level:** Principal Engineer
- **Language:** TypeScript, ESM; Node.js 22.18+ (native type stripping)
- **Exercise status:** pending

## Scenario and objective

East is the initial writer and West receives asynchronous replication. One acknowledged Billing write is missing in West when failover is requested. Promotion must check a loss budget and fence the previous writer.

**TypeScript / Node.js focus:** Epoch fencing, idempotency keys, replication snapshots, explicit loss budgets and failback.

## Purpose and rationale

- **Purpose:** Promote a replica only within a stated data-loss budget and fence the previous regional writer.
- **Why it matters:** Failover with an unreplicated acknowledged write can lose data; fencing also prevents the former writer from accepting writes.

## Expected output

A zero-loss promotion is rejected without changing the writer. Allowing one lost write promotes West and reports `order-b`. Old tokens fail; replay and replication allow zero-loss failback.

The demonstration prints these modeled results; `npm test -- 005` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Platform practicum:** Terraform or OpenTofu; load balancer and cloud network routing.
- **Applied:** file-backed acknowledgement ledger.

## Tools

- **Additional platform tools:** Terraform or OpenTofu; load balancer and cloud network routing.
- **Hands-on tools:** file-backed acknowledgement ledger.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 005`, `npm test -- 005`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Node built-ins used by this exercise:** `node:assert/strict`, `node:test`. No cloud account is required for the local model.

## Stack mastery checkpoint

- **Build:** Add region availability and a durable acknowledgement ledger separate from the failed primary. Compute missing acknowledged IDs when the former region cannot be read.
- **Practice with:** file-backed acknowledgement ledger. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Intermediate.
- **Tools to operate:** Terraform or OpenTofu; load balancer and cloud network routing.
- **Completion rule:** This is an additional required extension. The supplied TypeScript baseline and its passing tests do not prove proficiency with these tools. Use a disposable environment, record tool versions, commands, successful output, injected failure and recovery under `evidence/`, and link them in [SPEC.md](SPEC.md).

1. Define a two-region topology in a disposable cloud sandbox: primary and standby service placement, independent durable acknowledgement storage, routing and an explicit failover input. Keep provider configuration and state out of the repository.
2. Run `fmt`, `validate` and a saved plan. Review resource additions, replacements and region boundaries before apply. If a sandbox is unavailable, keep the plan as design evidence and leave this practicum open.
3. In the sandbox, fail the primary, fence stale writes, promote the standby and compare acknowledged IDs with recovered IDs. Record actual RTO/RPO and the reversal plan; destroy only resources created for this lab.
4. Route test traffic between primary and standby through a disposable load balancer, fail the primary and verify the stale writer stays fenced.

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

Follow `write()`, `replicate()` and `promote()`. Save the original token, promote West and then try to use that token again. Replaying a missing acknowledged operation is an explicit recovery action.

Before running the scenario, predict the baseline, failure and recovery outputs. Identify which state is shared and which state belongs to a consumer.

### 2. Run and capture observations

```bash
set -o pipefail
mkdir -p 005-multi-region-architecture/evidence
npm run lab -- 005 2>&1 | tee 005-multi-region-architecture/evidence/baseline.txt
npm test -- 005 2>&1 | tee 005-multi-region-architecture/evidence/tests.txt
```

Compare the demonstration with the Expected output section above.

Demonstrations catch expected failures so they can proceed to recovery. Tests assert the rejected behavior; an unexpected test failure exits nonzero. Read the observed output before proceeding.

### 3. Implement the required extensions

1. Add region availability and a durable acknowledgement ledger separate from the failed primary. Compute missing acknowledged IDs when the former region cannot be read.
2. Use a model clock to record detection, fencing, promotion and first successful write. Enforce an RTO of 5,000 model milliseconds and a zero-write-loss policy for the normal path.
3. Inject duplicate requests and a stale writer after failback. Add an audit event for an explicitly approved one-write loss exception, including approver and expiration.

Extend `lab.ts`, or add focused TypeScript files in this exercise folder. Add tests for the new behavior to `lab.test.ts`; include at least one failing scenario, one boundary condition and recovery. Use temporary directories for filesystem tests and injected clocks for deterministic time boundaries.

### 4. Measure and evaluate

Report missing acknowledged IDs, missing-write count, model recovery time and replication lag. A write-count budget is not a time-based RPO; calculate both when timestamps become available.

Compare these alternatives: Asynchronous replication with explicit loss approval versus synchronous acknowledgement with higher write latency. Explain the selected design using the observed data, and identify its owner and operational cost.

### 5. Verify and record the decision

```bash
npm run check
npm test -- 005
npm run lab -- 005
```

Complete the acceptance matrix and ADR in [SPEC.md](SPEC.md), linking actual evidence. Set this exercise's row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after every required extension and criterion has evidence. The original track has a separate tracker.

## Limits and reruns

All replicas and epochs are in one process. The baseline reads the old primary to calculate loss and overwrites snapshots on replication. It does not implement consensus, durable fencing or network partitions.

Each baseline demonstration starts with fresh state; exercise 006 also removes its temporary backup directory. Save previous evidence under a different name before repeating the capture commands. Keep new persistent adapters scoped to this exercise.

If `node` cannot execute a `.ts` file, verify Node is at least 22.18. If the compiler or Node typings are missing, rerun `npm ci` from the track root. An unknown exercise number returns exit status 2.

[Track index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/005-multi-region-architecture/README.md)
