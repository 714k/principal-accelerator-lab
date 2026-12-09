# 002. Multi-team golden paths — TypeScript / Node.js

- **Track:** Principal DevOps, Platform & CI/CD
- **Level:** Principal Engineer
- **Language:** TypeScript, ESM; Node.js 22.18+ (native type stripping)
- **Exercise status:** pending

## Scenario and objective

Two teams share a service template but upgrade independently. The platform owns health checks, telemetry and replica defaults; teams own labels. A manual edit must be detected before an upgrade overwrites it.

**TypeScript / Node.js focus:** Typed configuration, deterministic generation, field ownership, drift comparison and reversible migrations.

## Purpose and rationale

- **Purpose:** Generate versioned service templates for two teams while preserving consumer labels and detecting changes to platform-owned fields.
- **Why it matters:** A template upgrade can overwrite manual changes or consumer-owned labels unless drift and field ownership are checked first.

## Expected output

Billing's disabled telemetry appears in the drift list and blocks migration. Checkout upgrades to v2 and rolls back to an equal v1 configuration, retaining its labels.

The demonstration prints these modeled results; `npm test -- 002` should finish with no failed tests. When a scenario expects rejection, that rejection is not a test failure.

## Stack

- **Baseline:** TypeScript (ESM) on Node.js 22.18+, npm and Node built-ins.
- **Domain:** Linux, service contracts, CI/CD and platform infrastructure.
- **Platform practicum:** Docker Compose and Backstage Scaffolder.
- **Applied:** Node.js fs and crypto APIs.

## Tools

- **Additional platform tools:** Docker Compose and Backstage Scaffolder.
- **Hands-on tools:** Node.js fs and crypto APIs.
- **Runtime and commands:** Node.js 22.18+ with native TypeScript type stripping, npm, `npm run lab -- 002`, `npm test -- 002`, and `npm run check` (from the category directory).
- **Exercise files:** [lab.ts](lab.ts), [demo.ts](demo.ts), [lab.test.ts](lab.test.ts) and [SPEC.md](SPEC.md) for acceptance evidence.
- **Node built-ins used by this exercise:** `node:assert/strict`, `node:test`. No cloud account is required for the local model.

## Stack mastery checkpoint

- **Build:** Add a file-based template manifest containing version, owner and content digest. Generate configurations for both services and detect an edited manifest or managed field.
- **Practice with:** Node.js fs and crypto APIs. Install any additional dependency needed for this checkpoint.
- **Prove it:** Save the tool version and a reproducible command in `evidence/`; capture a successful run, an injected failure and recovery. Add an automated assertion for the failure boundary and link the evidence and one design trade-off in [SPEC.md](SPEC.md). Fixture output alone does not satisfy this checkpoint.

## Platform tool practicum

- **Progression:** Basic.
- **Tools to operate:** Docker Compose and Backstage Scaffolder.
- **Completion rule:** This is an additional required extension. The supplied TypeScript baseline and its passing tests do not prove proficiency with these tools. Use a disposable environment, record tool versions, commands, successful output, injected failure and recovery under `evidence/`, and link them in [SPEC.md](SPEC.md).

1. Package a small service produced by each versioned template with Docker and Docker Compose. Keep platform-owned health and telemetry settings separate from team-owned labels.
2. Create a Backstage Scaffolder template with explicit version and owner inputs. Generate Checkout and Billing examples, then alter a managed field and show that preview detects drift before apply.
3. Rebuild the same template version, compare generated configuration and image digests, and roll one consumer back while the other remains on the newer version.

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

Read `render()`, `drift()` and `migrate()`. v1 uses `/health`; v2 uses `/healthz`. Examine why a changed label is allowed while a disabled telemetry flag blocks migration.

Before running the scenario, predict the baseline, failure and recovery outputs. Identify which state is shared and which state belongs to a consumer.

### 2. Run and capture observations

```bash
set -o pipefail
mkdir -p 002-multi-team-golden-paths/evidence
npm run lab -- 002 2>&1 | tee 002-multi-team-golden-paths/evidence/baseline.txt
npm test -- 002 2>&1 | tee 002-multi-team-golden-paths/evidence/tests.txt
```

Compare the demonstration with the Expected output section above.

Demonstrations catch expected failures so they can proceed to recovery. Tests assert the rejected behavior; an unexpected test failure exits nonzero. Read the observed output before proceeding.

### 3. Implement the required extensions

1. Add a file-based template manifest containing version, owner and content digest. Generate configurations for both services and detect an edited manifest or managed field.
2. Implement a preview command that reports field changes without modifying the input. Require an explicit apply action and preserve a previous configuration for rollback.
3. Add a time-limited approved deviation for replicas. It must name a service, field, approver and expiry; expired deviations must appear as drift.

Extend `lab.ts`, or add focused TypeScript files in this exercise folder. Add tests for the new behavior to `lab.test.ts`; include at least one failing scenario, one boundary condition and recovery. Use temporary directories for filesystem tests and injected clocks for deterministic time boundaries.

### 4. Measure and evaluate

For ten renders per service, capture duration, changed fields and output digests. Budget zero unauthorized field overwrites and zero lost labels; define a local generation latency budget.

Compare these alternatives: Central enforced regeneration versus version-pinned templates with explicit field ownership. Explain the selected design using the observed data, and identify its owner and operational cost.

### 5. Verify and record the decision

```bash
npm run check
npm test -- 002
npm run lab -- 002
```

Complete the acceptance matrix and ADR in [SPEC.md](SPEC.md), linking actual evidence. Set this exercise's row in [TRACKER.csv](../TRACKER.csv) to `in_progress` while working and `done` only after every required extension and criterion has evidence. The original track has a separate tracker.

## Limits and reruns

The starter generates configuration objects. It does not deploy containers or prove that changing a health endpoint preserves availability. Live probes must support coexistence before rollout.

Each baseline demonstration starts with fresh state; exercise 006 also removes its temporary backup directory. Save previous evidence under a different name before repeating the capture commands. Keep new persistent adapters scoped to this exercise.

If `node` cannot execute a `.ts` file, verify Node is at least 22.18. If the compiler or Node typings are missing, rerun `npm ci` from the track root. An unknown exercise number returns exit status 2.

[Track index](../README.md) · [Original exercise](../../../python/01-principal-devops-platform-cicd/002-multi-team-golden-paths/README.md)
