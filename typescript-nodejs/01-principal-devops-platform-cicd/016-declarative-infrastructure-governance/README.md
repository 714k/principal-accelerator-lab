# 016. Declarative infrastructure governance — TypeScript / Node.js

- **Category:** 01-principal-devops-platform-cicd
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design versioned modules and policies for declarative infrastructure as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Compare desired and live infrastructure, preserve the manual diff and require approval before applying the full declarative inventory.

## Purpose and rationale

- **Purpose:** Compare desired and live infrastructure, preserve the manual diff and require approval before applying the full declarative inventory.
- **Why it matters:** Blindly applying desired infrastructure can erase manual changes or silently adopt unexpected resources.

## Expected output

| Scenario | Expected result |
| --- | --- |
| review baseline | `{"drift":["checkout"],"state":{"checkout":3,"billing":2},"action":"review"}` |
| unexpected resource | `{"drift":["unknown"],"state":{"checkout":2,"billing":2,"unknown":1},"action":"review"}` |
| approved recovery | `{"drift":["checkout"],"state":{"checkout":2,"billing":2},"action":"reconcile"}` |
| invalid replicas | `{"reject":"replicas"}` |

The demonstration prints these modeled results; `npm test -- 016` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Tool practicum:** Terraform or OpenTofu and Checkov; Crossplane.
- **Applied:** Terraform plan and plan digest.

## Tools

- **Additional tools:** Terraform or OpenTofu and Checkov; Crossplane.
- **Hands-on tools:** Terraform plan and plan digest.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 016`, `npm test -- 016`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Execution model:** local TypeScript and Node.js; no cloud account or external service is required for the supplied scenarios.
- **Shared helpers:** `shared/scenarios.ts`, `shared/validation.ts`.

## Stack mastery checkpoint

- **Build:** Bind approval to a canonical plan digest and recheck the live revision before apply.
- **Practice with:** Terraform plan and plan digest. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.
- **Cloud sandbox capstone:** To claim hands-on cloud proficiency, apply the approved plan to an isolated AWS, Azure or Google Cloud sandbox with a declared spend cap; verify drift, then destroy the resources. Record redacted plan/apply/destroy output and cleanup evidence. Keep credentials out of the repository.

## Platform tool practicum

- **Progression:** Intermediate.
- **Tools to operate:** Terraform or OpenTofu and Checkov; Crossplane.
- **Completion rule:** This is required in addition to the local TypeScript baseline. Use a local or disposable environment, keep credentials and private data out of the repository, and record tool versions, commands, success, failure and recovery under `evidence/`. Link the evidence and one design trade-off in [SPEC.md](SPEC.md).

1. Validate an infrastructure module, reject a policy-violating plan and compare the approved plan digest before apply in a disposable sandbox.
2. Add an automated assertion for the failure boundary where practical. Compare the run with correctness, latency, reliability and cost budgets declared before execution; explain any missed budget.
3. Model the approved infrastructure claim as a Crossplane composition in a disposable cluster; reject a claim outside its allowed region or size.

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
npm run lab -- 016
npm test -- 016
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Bind approval to a canonical plan digest and recheck the live revision before apply.
2. Add supported module versions and a scoped expiring migration exception; reject an unsupported Billing version.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 016-declarative-infrastructure-governance/evidence
npm run lab -- 016 2>&1 | tee 016-declarative-infrastructure-governance/evidence/scenarios.txt
npm test -- 016 2>&1 | tee 016-declarative-infrastructure-governance/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This is a local decision or state model. It does not provision infrastructure, enforce a kernel boundary or establish production availability.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/016-declarative-infrastructure-governance/README.md)
