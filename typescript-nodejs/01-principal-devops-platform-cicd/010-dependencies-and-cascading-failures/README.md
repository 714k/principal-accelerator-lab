# 010. Dependencies and cascading failures — TypeScript / Node.js

- **Track:** Principal DevOps, Platform & CI/CD
- **Level:** Principal Engineer
- **Language:** TypeScript, ESM; Node.js 22.18+ (native type stripping)
- **Exercise status:** pending

## Scenario and objective

A slow shared dependency amplifies retry traffic from Checkout and Billing. Bound attempts by deadlines and isolate consumer recovery using a circuit breaker with one half-open probe.

**TypeScript / Node.js focus:** Async state machines, deadlines, retry amplification, half-open concurrency and injected clocks.

## Purpose and rationale

- **Purpose:** Limit retry amplification and isolate consumer failures with deadlines and a circuit breaker.
- **Why it matters:** Unbounded retries against a slow dependency amplify load and can spread failure between consumers.

## Expected output

At 60 requests/model-second, four attempts produce 240 dependency attempts versus 120 under the 250 ms deadline. Five failed Checkout requests reach the dependency twice; Billing remains healthy. The recovery probe closes the circuit.

The demonstration prints these modeled results; `npm test -- 010` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Platform practicum:** OpenTelemetry Collector and Jaeger.
- **Applied:** node:http and abortable retries.

## Tools

- **Additional platform tools:** OpenTelemetry Collector and Jaeger.
- **Hands-on tools:** node:http and abortable retries.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 010`, `npm test -- 010`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Node built-ins used by this exercise:** `node:assert/strict`, `node:test`. No cloud account is required for the local model.

## Stack mastery checkpoint

- **Build:** Compose an actual async request wrapper with an overall deadline, abortable per-attempt timeout and bounded backoff. Retry only idempotent operations and classify retryable failures.
- **Practice with:** node:http and abortable retries. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Advanced.
- **Tools to operate:** OpenTelemetry Collector and Jaeger.
- **Completion rule:** This is an additional required extension. The supplied TypeScript baseline and its passing tests do not prove proficiency with these tools. Use a disposable environment, record tool versions, commands, successful output, injected failure and recovery under `evidence/`, and link them in [SPEC.md](SPEC.md).

1. Instrument the real HTTP wrapper with OpenTelemetry spans and counters for attempts, retries, timeouts, admissions and circuit rejections. Export traces through an OpenTelemetry Collector to Jaeger.
2. Run simultaneous Checkout and Billing traffic while the dependency slows. Correlate each original request with bounded attempts, deadline, bulkhead decision and final status; avoid recording request secrets.
3. Inject a failed half-open probe, then recover. Compare trace and counter totals with the dependency attempt budget and show that open-circuit rejections produce no downstream span.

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

Inspect `retryPlan()` separately from `CircuitBreaker.call()`. The retry function estimates costs without executing retries. Each consumer has its own breaker. After cooldown, only one probe enters.

Before running the scenario, predict the baseline, failure and recovery outputs. Identify which state is shared and which state belongs to a consumer.

### 2. Run and capture observations

```bash
set -o pipefail
mkdir -p 010-dependencies-and-cascading-failures/evidence
npm run lab -- 010 2>&1 | tee 010-dependencies-and-cascading-failures/evidence/baseline.txt
npm test -- 010 2>&1 | tee 010-dependencies-and-cascading-failures/evidence/tests.txt
```

Compare the demonstration with the Expected output section above.

Demonstrations catch expected failures so they can proceed to recovery. Tests assert the rejected behavior; an unexpected test failure exits nonzero. Read the observed output before proceeding.

### 3. Implement the required extensions

1. Compose an actual async request wrapper with an overall deadline, abortable per-attempt timeout and bounded backoff. Retry only idempotent operations and classify retryable failures.
2. Add a per-consumer concurrency bulkhead and a shared dependency attempt budget of 100/model-second. Show that 120 bounded attempts still exceed that budget and require admission control.
3. Exercise late completions, simultaneous calls and failed half-open probes. Add telemetry for admitted, retried, timed-out and circuit-rejected requests; never retry a locally rejected open-circuit request.

Extend `lab.ts`, or add focused TypeScript files in this exercise folder. Add tests for the new behavior to `lab.test.ts`; include at least one failing scenario, one boundary condition and recovery. Use temporary directories for filesystem tests and injected clocks for deterministic time boundaries.

### 4. Measure and evaluate

Report attempts per original request, admitted and rejected operations, dependency concurrency and end-to-end latency. Distinguish model milliseconds from measured wrapper latency; include traffic rejected to honor the capacity budget.

Compare these alternatives: Unbounded retries versus deadline-limited retries plus admission control; global versus per-consumer breakers. Explain the selected design using the observed data, and identify its owner and operational cost.

### 5. Verify and record the decision

```bash
npm run check
npm test -- 010
npm run lab -- 010
```

Complete the acceptance matrix and ADR in [SPEC.md](SPEC.md), linking actual evidence. Set this exercise's row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after every required extension and criterion has evidence. The original track has a separate tracker.

## Limits and reruns

The starter does not execute timeouts, retries, jitter or bulkheads. A breaker does not cancel already running operations or enforce total shared capacity; separate breakers alone cannot protect a saturated shared backend.

Each baseline demonstration starts with fresh state; exercise 006 also removes its temporary backup directory. Save previous evidence under a different name before repeating the capture commands. Keep new persistent adapters scoped to this exercise.

If `node` cannot execute a `.ts` file, verify Node is at least 22.18. If the compiler or Node typings are missing, rerun `npm ci` from the track root. An unknown exercise number returns exit status 2.

[Track index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/010-dependencies-and-cascading-failures/README.md)
