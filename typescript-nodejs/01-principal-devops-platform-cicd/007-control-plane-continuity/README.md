# 007. Control plane continuity — TypeScript / Node.js

- **Track:** Principal DevOps, Platform & CI/CD
- **Level:** Principal Engineer
- **Language:** TypeScript, ESM; Node.js 22.18+ (native type stripping)
- **Exercise status:** pending

## Scenario and objective

The deployment controller crashes after updating Checkout to v2 while Billing still runs v1. Existing service state must remain usable, and reconciliation must resume without repeating successful work.

**TypeScript / Node.js focus:** Desired versus observed state, idempotent reconciliation, fault injection and control/data plane separation.

## Purpose and rationale

- **Purpose:** Keep workloads serving through a controller outage and resume idempotent reconciliation afterward.
- **Why it matters:** A control-plane outage should leave existing workloads serving and allow reconciliation to resume without duplicate updates.

## Expected output

During the simulated outage, Checkout serves v2 and Billing serves v1 with modeled status 200. Resuming converges to v2 with exactly two total updates; a second reconcile changes nothing. Rollback returns both to v1.

The demonstration prints these modeled results; `npm test -- 007` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Platform practicum:** Kubernetes, Kustomize and Argo CD.
- **Applied:** file-backed checkpoints.

## Tools

- **Additional platform tools:** Kubernetes, Kustomize and Argo CD.
- **Hands-on tools:** file-backed checkpoints.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 007`, `npm test -- 007`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Node built-ins used by this exercise:** `node:assert/strict`, `node:test`. No cloud account is required for the local model.

## Stack mastery checkpoint

- **Build:** Persist live and desired state separately. Restart a new controller instance after a crash and prove it resumes from persisted progress.
- **Practice with:** file-backed checkpoints. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Intermediate → advanced.
- **Tools to operate:** Kubernetes, Kustomize and Argo CD.
- **Completion rule:** This is an additional required extension. The supplied TypeScript baseline and its passing tests do not prove proficiency with these tools. Use a disposable environment, record tool versions, commands, successful output, injected failure and recovery under `evidence/`, and link them in [SPEC.md](SPEC.md).

1. Represent desired configuration as Kustomize bases and environment overlays, then let Argo CD reconcile a disposable cluster. Keep live service traffic separate from the controller.
2. Suspend reconciliation or make the controller unavailable, change the desired generation and prove the last valid service configuration still responds to both consumers.
3. Restore the controller, reject a stale generation, reconcile only the affected service and roll back using a newer desired-state generation. Save sync and drift evidence.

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

Inspect `Controller.reconcile()` and `serve()`. Crash after one update, disable controller availability and read both live revisions. Re-enable the controller and reconcile twice.

Before running the scenario, predict the baseline, failure and recovery outputs. Identify which state is shared and which state belongs to a consumer.

### 2. Run and capture observations

```bash
set -o pipefail
mkdir -p 007-control-plane-continuity/evidence
npm run lab -- 007 2>&1 | tee 007-control-plane-continuity/evidence/baseline.txt
npm test -- 007 2>&1 | tee 007-control-plane-continuity/evidence/tests.txt
```

Compare the demonstration with the Expected output section above.

Demonstrations catch expected failures so they can proceed to recovery. Tests assert the rejected behavior; an unexpected test failure exits nonzero. Read the observed output before proceeding.

### 3. Implement the required extensions

1. Persist live and desired state separately. Restart a new controller instance after a crash and prove it resumes from persisted progress.
2. Run a local HTTP data plane that serves the last valid configuration while a separate control loop is unavailable. Probe both consumers throughout the interruption.
3. Add generation numbers and reject stale desired-state updates. Record drift and reconcile only the affected service; document how rollback creates a newer generation.

Extend `lab.ts`, or add focused TypeScript files in this exercise folder. Add tests for the new behavior to `lab.test.ts`; include at least one failing scenario, one boundary condition and recovery. Use temporary directories for filesystem tests and injected clocks for deterministic time boundaries.

### 4. Measure and evaluate

Record real probe error rate and p95 latency, model update count, drift age and real convergence duration. Set a convergence budget before the drill; the supplied status field is not an availability measurement.

Compare these alternatives: A controller on every request path versus asynchronous reconciliation of independently serving workloads. Explain the selected design using the observed data, and identify its owner and operational cost.

### 5. Verify and record the decision

```bash
npm run check
npm test -- 007
npm run lab -- 007
```

Complete the acceptance matrix and ADR in [SPEC.md](SPEC.md), linking actual evidence. Set this exercise's row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after every required extension and criterion has evidence. The original track has a separate tracker.

## Limits and reruns

The starter is an in-memory model; `serve()` returns a modeled status and does not contact a running workload. A process restart loses its state until the persistence extension is implemented.

Each baseline demonstration starts with fresh state; exercise 006 also removes its temporary backup directory. Save previous evidence under a different name before repeating the capture commands. Keep new persistent adapters scoped to this exercise.

If `node` cannot execute a `.ts` file, verify Node is at least 22.18. If the compiler or Node typings are missing, rerun `npm ci` from the track root. An unknown exercise number returns exit status 2.

[Track index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/007-control-plane-continuity/README.md)
