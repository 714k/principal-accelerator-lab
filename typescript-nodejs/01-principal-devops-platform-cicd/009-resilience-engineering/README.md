# 009. Resilience engineering — TypeScript / Node.js

- **Track:** Principal DevOps, Platform & CI/CD
- **Level:** Principal Engineer
- **Language:** TypeScript, ESM; Node.js 22.18+ (native type stripping)
- **Exercise status:** pending

## Scenario and objective

Inject delay into Checkout while Billing acts as the unaffected control. Increase the fault gradually and stop at a 25 ms observed latency boundary. Remove the fault on normal completion, abort and exceptions.

**TypeScript / Node.js focus:** Async probes, monotonic timing, injected clocks, try/finally cleanup and experiment safety boundaries.

## Purpose and rationale

- **Purpose:** Run a bounded delay experiment with a control consumer, a stop threshold, and guaranteed cleanup.
- **Why it matters:** Fault injection needs a stop boundary and reliable cleanup so the experiment does not leave a service degraded.

## Expected output

Normally the 40 ms Checkout stage crosses the 25 ms threshold and the 80 ms stage never runs. Cleanup sets delay to zero. On a busy machine an earlier stage can abort; record the actual stage and scheduling noise.

The demonstration prints these modeled results; `npm test -- 009` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Platform practicum:** k6 and Toxiproxy.
- **Applied:** AbortController and timers.

## Tools

- **Additional platform tools:** k6 and Toxiproxy.
- **Hands-on tools:** AbortController and timers.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 009`, `npm test -- 009`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Node built-ins used by this exercise:** `node:assert/strict`, `node:test`. No cloud account is required for the local model.

## Stack mastery checkpoint

- **Build:** Add a total experiment deadline and per-probe timeout with `AbortController`. Make the delay injector honor cancellation and prove a hung probe does not block cleanup.
- **Practice with:** AbortController and timers. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Advanced.
- **Tools to operate:** k6 and Toxiproxy.
- **Completion rule:** This is an additional required extension. The supplied TypeScript baseline and its passing tests do not prove proficiency with these tools. Use a disposable environment, record tool versions, commands, successful output, injected failure and recovery under `evidence/`, and link them in [SPEC.md](SPEC.md).

1. Place Toxiproxy between a local client and dependency. Use k6 to collect a baseline of at least 100 requests per consumer, with thresholds for error rate and p95 latency.
2. Inject only the approved delay or outage scope. Demonstrate automatic abort on threshold breach, cancellation of hung probes and preservation of Billing when Checkout is impaired.
3. Remove the fault, rerun the same probes and capture baseline, fault and recovery results with exact time windows and tool versions.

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

Read `experiment()` and `DelayInjector.call()`. Stages are 0, 10, 40 and 80 ms; the default probe measures real local durations. Tests use a fake clock so timing assertions are deterministic.

Before running the scenario, predict the baseline, failure and recovery outputs. Identify which state is shared and which state belongs to a consumer.

### 2. Run and capture observations

```bash
set -o pipefail
mkdir -p 009-resilience-engineering/evidence
npm run lab -- 009 2>&1 | tee 009-resilience-engineering/evidence/baseline.txt
npm test -- 009 2>&1 | tee 009-resilience-engineering/evidence/tests.txt
```

Compare the demonstration with the Expected output section above.

Demonstrations catch expected failures so they can proceed to recovery. Tests assert the rejected behavior; an unexpected test failure exits nonzero. Read the observed output before proceeding.

### 3. Implement the required extensions

1. Add a total experiment deadline and per-probe timeout with `AbortController`. Make the delay injector honor cancellation and prove a hung probe does not block cleanup.
2. Add an explicit approved scope (service and maximum delay), approver and expiration. Reject expired authorization or a stage outside that scope before injecting a fault.
3. Collect baseline, fault and recovery windows with at least 100 probes per consumer. Compare error rates and p95 latency, and add a deliberately thrown probe exception.

Extend `lab.ts`, or add focused TypeScript files in this exercise folder. Add tests for the new behavior to `lab.test.ts`; include at least one failing scenario, one boundary condition and recovery. Use temporary directories for filesystem tests and injected clocks for deterministic time boundaries.

### 4. Measure and evaluate

The supplied stop condition applies to an individual measured sample, not a p95. The extension must report p95 and error rates over the declared windows, plus total experiment duration and cleanup time.

Compare these alternatives: Sequential escalating experiments with fast abort versus simultaneous broad fault injection; real timers versus deterministic clocks for tests. Explain the selected design using the observed data, and identify its owner and operational cost.

### 5. Verify and record the decision

```bash
npm run check
npm test -- 009
npm run lab -- 009
```

Complete the acceptance matrix and ADR in [SPEC.md](SPEC.md), linking actual evidence. Set this exercise's row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after every required extension and criterion has evidence. The original track has a separate tracker.

## Limits and reruns

The starter probes sequentially and cannot cancel a hung custom probe. It does not create a production fault or prove regional isolation. Timer precision depends on host scheduling.

Each baseline demonstration starts with fresh state; exercise 006 also removes its temporary backup directory. Save previous evidence under a different name before repeating the capture commands. Keep new persistent adapters scoped to this exercise.

If `node` cannot execute a `.ts` file, verify Node is at least 22.18. If the compiler or Node typings are missing, rerun `npm ci` from the track root. An unknown exercise number returns exit status 2.

[Track index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/009-resilience-engineering/README.md)
