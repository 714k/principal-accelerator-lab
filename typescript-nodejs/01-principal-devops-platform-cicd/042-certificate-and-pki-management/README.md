# 042. Certificate and PKI management — TypeScript / Node.js

- **Category:** 01-principal-devops-platform-cicd
- **Level:** Principal Engineer
- **Status:** pending
- **Runtime:** Node.js 22.18+, TypeScript with native type stripping and ESM

## Objective and local scenario

Design automated certificate issuance, renewal, and revocation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

Model trust-bundle overlap, exact hostname matching and certificate validity windows during an intermediate-CA rotation.

## Purpose and rationale

- **Purpose:** Model trust-bundle overlap, exact hostname matching and certificate validity windows during an intermediate-CA rotation.
- **Why it matters:** Certificate rotation needs overlapping trust and exact validity checks to avoid rejecting healthy peers.

## Expected output

| Scenario | Expected result |
| --- | --- |
| overlap baseline | `"accept"` |
| old pin fails | `"reject:trust"` |
| recovery new trust | `"accept"` |
| expiry boundary | `"reject:validity"` |

The demonstration prints these modeled results; `npm test -- 042` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Tool practicum:** OpenSSL and cert-manager.
- **Applied:** OpenSSL and Node.js TLS.

## Tools

- **Additional tools:** OpenSSL and cert-manager.
- **Hands-on tools:** OpenSSL and Node.js TLS.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 042`, `npm test -- 042`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts), [fixtures.ts](fixtures.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Execution model:** local TypeScript and Node.js; no cloud account or external service is required for the supplied scenarios.
- **Shared helpers:** `shared/scenarios.ts`.

## Stack mastery checkpoint

- **Build:** Generate local CA/leaf certificates and validate real chains with Node TLS; do not alter the system trust store.
- **Practice with:** OpenSSL and Node.js TLS. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Advanced.
- **Tools to operate:** OpenSSL and cert-manager.
- **Completion rule:** This is required in addition to the local TypeScript baseline. Use a local or disposable environment, keep credentials and private data out of the repository, and record tool versions, commands, success, failure and recovery under `evidence/`. Link the evidence and one design trade-off in [SPEC.md](SPEC.md).

1. Issue and rotate a local certificate, reject an expired or wrong-host certificate and prove clients reconnect to the renewed identity.
2. Add an automated assertion for the failure boundary where practical. Compare the run with correctness, latency, reliability and cost budgets declared before execution; explain any missed budget.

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
npm run lab -- 042
npm test -- 042
```

Compare the demonstration with the Expected output table above.

Expected rejections are caught only by the demonstration harness; unexpected errors stop the process. Tests must fail if a forbidden input succeeds. Modify a fixture to predict a different outcome, then add its expected result rather than changing an assertion to accept a failure.

### 3. Implement the required extensions

1. Generate local CA/leaf certificates and validate real chains with Node TLS; do not alter the system trust store.
2. Run both consumers with old-only and overlapping bundles, then retire the old CA after observed adoption.

Add tests to `lab.test.ts` or additional cases to `fixtures.ts`. Keep clocks and provider responses injectable. Document at least two alternatives, a migration/coexistence sequence and an explicit rollback or recovery trigger for both consumers.

### 4. Collect evidence

Before running the extended experiment, declare numeric correctness, latency, error and cost budgets with units and observation windows. Capture a baseline, failure and recovery using the same workload; explain any missed budget. Label synthetic time/cost separately from measured execution time.

For Bash / WSL, from the category directory:

```bash
set -o pipefail
mkdir -p 042-certificate-and-pki-management/evidence
npm run lab -- 042 2>&1 | tee 042-certificate-and-pki-management/evidence/scenarios.txt
npm test -- 042 2>&1 | tee 042-certificate-and-pki-management/evidence/tests.txt
npm run check
```

Preserve earlier evidence before overwriting files. The baseline starts with fresh local inputs on each run. Keep new adapters and state inside this exercise and use temporary directories in tests.

### 5. Complete the decision record

Fill [SPEC.md](SPEC.md) with observed results and evidence. Set the row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after all required extensions and acceptance criteria pass. The supplied implementation and passing baseline tests do not complete the exercise.

## Scope and limitations

This is certificate metadata evaluation, not cryptographic chain verification. The required TLS extension must validate signatures, names and trust paths on actual certificates.

If `.ts` execution fails, check Node is 22.18+. If typing dependencies are missing, run `npm ci` inside the category directory. Use a three-digit exercise number; unknown numbers exit 2.

[Category index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/042-certificate-and-pki-management/README.md)
