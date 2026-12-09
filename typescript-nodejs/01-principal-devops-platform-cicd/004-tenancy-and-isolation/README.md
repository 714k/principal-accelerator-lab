# 004. Tenancy and isolation model — TypeScript / Node.js

- **Track:** Principal DevOps, Platform & CI/CD
- **Level:** Principal Engineer
- **Language:** TypeScript, ESM; Node.js 22.18+ (native type stripping)
- **Exercise status:** pending

## Scenario and objective

Checkout and Billing share a worker platform. Checkout has four reserved resource units; Billing has two. A noisy consumer must not allocate or release another consumer's resources.

**TypeScript / Node.js focus:** Encapsulation with Map, ownership checks, resource leases, quota accounting and idempotent release.

## Purpose and rationale

- **Purpose:** Enforce separate resource reservations and lease ownership for Checkout and Billing on one shared worker platform.
- **Why it matters:** Shared workers need enforceable tenant limits so one consumer cannot exhaust or release another consumer's capacity.

## Expected output

A fifth Checkout unit is rejected; Billing cannot allocate in Checkout; Billing still obtains two units. Releasing both leases returns usage to zero.

The demonstration prints these modeled results; `npm test -- 004` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Platform practicum:** Kubernetes, kubectl and RBAC.
- **Applied:** AbortController and node:test.

## Tools

- **Additional platform tools:** Kubernetes, kubectl and RBAC.
- **Hands-on tools:** AbortController and node:test.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 004`, `npm test -- 004`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Node built-ins used by this exercise:** `node:assert/strict`, `node:test`. No cloud account is required for the local model.

## Stack mastery checkpoint

- **Build:** Wrap each acquired lease in `try/finally` around an asynchronous operation. Inject an operation failure and show that resources are released.
- **Practice with:** AbortController and node:test. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Intermediate.
- **Tools to operate:** Kubernetes, kubectl and RBAC.
- **Completion rule:** This is an additional required extension. The supplied TypeScript baseline and its passing tests do not prove proficiency with these tools. Use a disposable environment, record tool versions, commands, successful output, injected failure and recovery under `evidence/`, and link them in [SPEC.md](SPEC.md).

1. Create two namespaces in a disposable local Kubernetes cluster such as kind, with a ServiceAccount, Role/RoleBinding, ResourceQuota and LimitRange for each tenant.
2. Use `kubectl auth can-i` and a real create request to show that Checkout cannot modify Billing resources. Trigger an over-quota rejection and a permitted request under the quota.
3. Delete the test resources and repeat the allowed request. Map the authenticated ServiceAccount to the tenant rather than accepting a tenant name from the request body.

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

Read `TenantPool.acquire()` and `release()`. Each lease has one owner. Fill Checkout's quota and observe that Billing can still allocate its reservation. Identity arguments represent a trusted authentication boundary.

Before running the scenario, predict the baseline, failure and recovery outputs. Identify which state is shared and which state belongs to a consumer.

### 2. Run and capture observations

```bash
set -o pipefail
mkdir -p 004-tenancy-and-isolation/evidence
npm run lab -- 004 2>&1 | tee 004-tenancy-and-isolation/evidence/baseline.txt
npm test -- 004 2>&1 | tee 004-tenancy-and-isolation/evidence/tests.txt
```

Compare the demonstration with the Expected output section above.

Demonstrations catch expected failures so they can proceed to recovery. Tests assert the rejected behavior; an unexpected test failure exits nonzero. Read the observed output before proceeding.

### 3. Implement the required extensions

1. Wrap each acquired lease in `try/finally` around an asynchronous operation. Inject an operation failure and show that resources are released.
2. Add lease expiry using an injected clock, with safe cleanup and a per-tenant audit log. Test release after expiry and repeated cleanup.
3. Add a total pool limit and an admission check that rejects overcommitted reservations. Document how authenticated identities map to tenant names; never trust a request body to choose the actor.

Extend `lab.ts`, or add focused TypeScript files in this exercise folder. Add tests for the new behavior to `lab.test.ts`; include at least one failing scenario, one boundary condition and recovery. Use temporary directories for filesystem tests and injected clocks for deterministic time boundaries.

### 4. Measure and evaluate

For 100 mixed allocation/release operations, capture admitted/rejected counts and peak usage per tenant. Require zero unauthorized operations, zero leaked units and no capacity overshoot.

Compare these alternatives: Dedicated pools with stronger isolation versus a shared pool with enforceable reservations. Explain the selected design using the observed data, and identify its owner and operational cost.

### 5. Verify and record the decision

```bash
npm run check
npm test -- 004
npm run lab -- 004
```

Complete the acceptance matrix and ADR in [SPEC.md](SPEC.md), linking actual evidence. Set this exercise's row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after every required extension and criterion has evidence. The original track has a separate tracker.

## Limits and reruns

This in-process accounting model does not enforce OS, container or Kubernetes isolation. It has no authentication, network policy or distributed quota coordinator.

Each baseline demonstration starts with fresh state; exercise 006 also removes its temporary backup directory. Save previous evidence under a different name before repeating the capture commands. Keep new persistent adapters scoped to this exercise.

If `node` cannot execute a `.ts` file, verify Node is at least 22.18. If the compiler or Node typings are missing, rerun `npm ci` from the track root. An unknown exercise number returns exit status 2.

[Track index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/004-tenancy-and-isolation/README.md)
