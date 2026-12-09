# 008. Capacity and saturation management — TypeScript / Node.js

- **Track:** Principal DevOps, Platform & CI/CD
- **Level:** Principal Engineer
- **Language:** TypeScript, ESM; Node.js 22.18+ (native type stripping)
- **Exercise status:** pending

## Scenario and objective

Two consumers share 100 operations per model second. Checkout reserves 60 units and Billing reserves 20. Distribute spare capacity fairly while respecting per-service limits during a correlated spike.

**TypeScript / Node.js focus:** Pure allocation functions, integer resource accounting, admission control and invariant-based tests.

## Purpose and rationale

- **Purpose:** Allocate shared capacity with per-service reservations and fair spare-capacity distribution under a spike.
- **Why it matters:** Correlated demand can consume shared capacity unless reservations and fair spare-capacity allocation are explicit.

## Expected output

Baseline demand 40/20 is fully served. At demand 120/120, grants are 70/30 and deferred work is 50/90. Recovery to baseline removes deferral. Overcommitted reservations are rejected.

The demonstration prints these modeled results; `npm test -- 008` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Platform practicum:** Prometheus and Grafana.
- **Applied:** queue simulation and measured counters.

## Tools

- **Additional platform tools:** Prometheus and Grafana.
- **Hands-on tools:** queue simulation and measured counters.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 008`, `npm test -- 008`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Node built-ins used by this exercise:** `node:assert/strict`, `node:test`. No cloud account is required for the local model.

## Stack mastery checkpoint

- **Build:** Add a ten-tick queue model with arrivals, granted work, bounded backlog and explicit dropped work. Model a three-tick correlated spike followed by recovery.
- **Practice with:** queue simulation and measured counters. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Advanced.
- **Tools to operate:** Prometheus and Grafana.
- **Completion rule:** This is an additional required extension. The supplied TypeScript baseline and its passing tests do not prove proficiency with these tools. Use a disposable environment, record tool versions, commands, successful output, injected failure and recovery under `evidence/`, and link them in [SPEC.md](SPEC.md).

1. Expose real queue depth, admitted work, dropped work and per-tenant saturation metrics from an executable wrapper around the capacity model. Scrape it with Prometheus and build a Grafana dashboard.
2. Run steady traffic, a correlated spike and recovery. Set backlog and recovery budgets before the run and capture query results for both tenants.
3. Compare fixed reservations with weighted allocation using the same input. Explain metric cardinality and show that a tenant with zero demand does not receive phantom work.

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

Read the reservation pass and round-robin spare-capacity loop in `allocate()`. Track capacity conservation. The test sweeps 961 demand combinations instead of testing only the demonstration inputs.

Before running the scenario, predict the baseline, failure and recovery outputs. Identify which state is shared and which state belongs to a consumer.

### 2. Run and capture observations

```bash
set -o pipefail
mkdir -p 008-capacity-and-saturation-management/evidence
npm run lab -- 008 2>&1 | tee 008-capacity-and-saturation-management/evidence/baseline.txt
npm test -- 008 2>&1 | tee 008-capacity-and-saturation-management/evidence/tests.txt
```

Compare the demonstration with the Expected output section above.

Demonstrations catch expected failures so they can proceed to recovery. Tests assert the rejected behavior; an unexpected test failure exits nonzero. Read the observed output before proceeding.

### 3. Implement the required extensions

1. Add a ten-tick queue model with arrivals, granted work, bounded backlog and explicit dropped work. Model a three-tick correlated spike followed by recovery.
2. Add a policy rollout from reservations 60/20 to 50/30 and a rollback. Validate the full new policy before replacing the active one.
3. Compare stable round-robin spare allocation with weighted allocation. Measure queue age and cost under identical input; include a tenant requesting zero work.

Extend `lab.ts`, or add focused TypeScript files in this exercise folder. Add tests for the new behavior to `lab.test.ts`; include at least one failing scenario, one boundary condition and recovery. Use temporary directories for filesystem tests and injected clocks for deterministic time boundaries.

### 4. Measure and evaluate

Use operations/model-second, queue age in ticks, per-tenant deferral and synthetic cost per processed operation. Define maximum backlog and recovery-tick budgets before running the extended model.

Compare these alternatives: Fixed reservations with spare sharing versus weighted fair allocation; queueing versus early load shedding. Explain the selected design using the observed data, and identify its owner and operational cost.

### 5. Verify and record the decision

```bash
npm run check
npm test -- 008
npm run lab -- 008
```

Complete the acceptance matrix and ADR in [SPEC.md](SPEC.md), linking actual evidence. Set this exercise's row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after every required extension and criterion has evidence. The original track has a separate tracker.

## Limits and reruns

The allocator models one interval and has no real workers or persistent backlog. The unit-by-unit loop suits small capacities; explain its scaling cost before applying it to large numbers.

Each baseline demonstration starts with fresh state; exercise 006 also removes its temporary backup directory. Save previous evidence under a different name before repeating the capture commands. Keep new persistent adapters scoped to this exercise.

If `node` cannot execute a `.ts` file, verify Node is at least 22.18. If the compiler or Node typings are missing, rerun `npm ci` from the track root. An unknown exercise number returns exit status 2.

[Track index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/008-capacity-and-saturation-management/README.md)
