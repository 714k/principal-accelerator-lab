# 007. Multi-repository strategy

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 007
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/02-principal-frontend-architecture/007-multi-repository-strategy/README.md).

## What to do

Design a protocol for versioning, publishing, and testing across repositories as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

The shared UI repository publishes a compatible release before either application updates. You will evaluate provider/consumer deployment orders from a local version matrix and identify consumers affected by removal. No package or source repository is published by this walkthrough.

## Tools and prerequisites

Use **Node.js 22+**, npm, Bash, and a text editor. The Node experiments use built-in APIs. Install Node from the [official download/installation page](https://nodejs.org/en/download) for your OS; on Windows run the shell examples inside WSL2. Node 22 is the minimum lab version, not a recommendation to ignore current security updates.

Run `bash` first if your terminal uses another shell. Start at the repository root for step 1. Every later command uses the same exercise directory; do not `cd lab`, because evidence paths and persistent data are relative to the exercise.

## Guided lab

### 1. Create an isolated workspace

These commands create the files you will use; no lab implementation is assumed to exist already. For a fresh rerun, move old `lab/` and `evidence/` aside rather than mixing state from earlier attempts.

```bash
cd python/02-principal-frontend-architecture/007-multi-repository-strategy
set -euo pipefail
mkdir -p lab evidence
node --version | tee evidence/node-version.txt
npm --version | tee evidence/npm-version.txt
node -e 'if(Number(process.versions.node.split(".")[0])<22)throw Error("Node 22+ required")'
```

Expected: all prerequisite checks succeed. Fix a missing tool/runtime before continuing. `lab/` holds inputs/code; `evidence/` holds the outputs you actually observe.

### 2. Create the exact inputs and program files

Copy each complete block into the terminal, including the `cat` line and final `LABFILE` marker. The single-quoted heredoc keeps JavaScript/Python/JSON literal. Alternatively create the named file in your editor and paste only the content between those lines. All paths below are relative to this exercise directory.

**`lab/scenarios.json`**

```bash
mkdir -p lab
cat > lab/scenarios.json <<'LABFILE'
{
  "baseline": {
    "why": "Exercise the existing deployment pair.",
    "input": {
      "support": {
        "ui-v1": [
          "checkout-v1",
          "billing-v1"
        ]
      },
      "orders": [
        [
          "ui-v1",
          "checkout-v1"
        ],
        [
          "ui-v1",
          "billing-v1"
        ]
      ]
    },
    "expected": {
      "checks": [
        {
          "provider": "ui-v1",
          "consumer": "checkout-v1",
          "ok": true
        },
        {
          "provider": "ui-v1",
          "consumer": "billing-v1",
          "ok": true
        }
      ],
      "allowed": true,
      "affected": []
    }
  },
  "failure": {
    "why": "Publish a package contract that abandons Billing.",
    "input": {
      "support": {
        "ui-v2": [
          "checkout-v2"
        ]
      },
      "orders": [
        [
          "ui-v2",
          "checkout-v2"
        ],
        [
          "ui-v2",
          "billing-v1"
        ]
      ]
    },
    "expected": {
      "checks": [
        {
          "provider": "ui-v2",
          "consumer": "checkout-v2",
          "ok": true
        },
        {
          "provider": "ui-v2",
          "consumer": "billing-v1",
          "ok": false
        }
      ],
      "allowed": false,
      "affected": [
        "billing-v1"
      ]
    }
  },
  "recovery": {
    "why": "Check package-first and consumer-first bridge orders.",
    "input": {
      "support": {
        "ui-v1": [
          "checkout-v2"
        ],
        "ui-v2": [
          "checkout-v2",
          "billing-v1"
        ]
      },
      "orders": [
        [
          "ui-v2",
          "billing-v1"
        ],
        [
          "ui-v1",
          "checkout-v2"
        ],
        [
          "ui-v2",
          "checkout-v2"
        ]
      ]
    },
    "expected": {
      "checks": [
        {
          "provider": "ui-v2",
          "consumer": "billing-v1",
          "ok": true
        },
        {
          "provider": "ui-v1",
          "consumer": "checkout-v2",
          "ok": true
        },
        {
          "provider": "ui-v2",
          "consumer": "checkout-v2",
          "ok": true
        }
      ],
      "allowed": true,
      "affected": []
    }
  }
}
LABFILE
```

**`lab/experiment.mjs`**

```bash
mkdir -p lab
cat > lab/experiment.mjs <<'LABFILE'
export function evaluate(x) {
 const checks=x.orders.map(([provider,consumer])=>({provider,consumer,ok:x.support[provider].includes(consumer)}));
 return {checks,allowed:checks.every(c=>c.ok),affected:checks.filter(c=>!c.ok).map(c=>c.consumer)};
}
LABFILE
```

**`lab/run.mjs`**

```bash
mkdir -p lab
cat > lab/run.mjs <<'LABFILE'
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {performance} from 'node:perf_hooks';
import {evaluate} from './experiment.mjs';
const mode=process.argv[2]??'baseline';
const scenarios=JSON.parse(await readFile(new URL('scenarios.json',import.meta.url),'utf8'));
assert.ok(Object.hasOwn(scenarios,mode),'Use baseline, failure, or recovery');
const {input,expected}=scenarios[mode];
const started=performance.now();
const result=await evaluate(structuredClone(input));
assert.deepEqual(result,expected,'Observed result differs from the fixture contract');
console.log(JSON.stringify({mode,result,duration_ms:Number((performance.now()-started).toFixed(3)),fixture_matched:true},null,2));
LABFILE
```

In `lab/scenarios.json`, each mode has an `input` and an independently specified `expected` result. The implementation reads only `input`; the runner compares its output with `expected`. Change the input to investigate a new case, and derive the expected result from the written contract rather than copying program output. The reported duration measures this local run only.

A successful **failure** run means the documented failure/rejection was reproduced and matched its assertion. It does not approve a vulnerable behavior for deployment. Unexpected outcomes exit nonzero and, with `pipefail`, stop the walkthrough.

### 3. Run the baseline case

Exercise the existing deployment pair.

```bash
node lab/run.mjs baseline | tee evidence/baseline.json
```

**Expected result:** the `result` object matches the baseline `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "checks": [
    {
      "provider": "ui-v1",
      "consumer": "checkout-v1",
      "ok": true
    },
    {
      "provider": "ui-v1",
      "consumer": "billing-v1",
      "ok": true
    }
  ],
  "allowed": true,
  "affected": []
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 4. Run the failure case

Publish a package contract that abandons Billing.

```bash
node lab/run.mjs failure | tee evidence/failure.json
```

**Expected result:** the `result` object matches the failure `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "checks": [
    {
      "provider": "ui-v2",
      "consumer": "checkout-v2",
      "ok": true
    },
    {
      "provider": "ui-v2",
      "consumer": "billing-v1",
      "ok": false
    }
  ],
  "allowed": false,
  "affected": [
    "billing-v1"
  ]
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 5. Run the recovery case

Check package-first and consumer-first bridge orders.

```bash
node lab/run.mjs recovery | tee evidence/recovery.json
```

**Expected result:** the `result` object matches the recovery `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "checks": [
    {
      "provider": "ui-v2",
      "consumer": "billing-v1",
      "ok": true
    },
    {
      "provider": "ui-v1",
      "consumer": "checkout-v2",
      "ok": true
    },
    {
      "provider": "ui-v2",
      "consumer": "checkout-v2",
      "ok": true
    }
  ],
  "allowed": true,
  "affected": []
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 6. Review scope, trade-offs, and additional checks

Compare a release train with independent releases plus a compatibility matrix. Verify each allowed pair using actual contract tests in separate checkouts; an asserted support list must not replace those tests. Record consumers by deployed version, not merely repository default branch.

### 7. Record evidence and finish the exercise criteria

Create a review file with this exact structure, then replace each `not measured` entry with observations from your run:

```bash
cat > lab/acceptance.md <<'LABFILE'
# Acceptance review

| Criterion | Implementation/input path | Command or manual procedure | Threshold | Observed result | Evidence path | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Baseline for both consumers | lab/ | Step 3 | Match the documented baseline | not measured | evidence/baseline.json | open |
| Primary failure and containment | lab/ | Step 4 | Match the documented failure boundary | not measured | evidence/failure.json | open |
| Recovery / compatible rollback | lab/ | Step 5 | Match the documented recovery | not measured | evidence/recovery.json | open |
| Remaining SPEC criteria | SPEC.md section 4 | Add exact procedure before running | Set numeric values and windows | not measured | Add actual evidence path | open |
LABFILE
```

Read **[SPEC.md](SPEC.md) section 4** and add a separate row for each remaining criterion. Name owners and versioned contracts, accept/reject fixtures, numeric quality/availability/latency/cost budgets and observation windows, drift detection, an approved exception with expiry, coexistence, and rollback. Mark synthetic scores, model time, token units, and cost assumptions explicitly. A local fixture run does not automatically satisfy all SPEC criteria.

Complete **SPEC section 5 (ADR)** with tool versions, exact commands, observed results, two design alternatives, the chosen trade-off, limitations, and follow-up owners. Keep sensitive real inputs out of evidence. Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working and `done` only when every required criterion has verifiable passing evidence.

## Troubleshooting and reruns

- **Missing file:** run `pwd`; it must be this exercise directory. Create every named file in step 2 before running the program.
- **Unexpected assertion:** inspect `evidence/` and the matching fixture. A mismatch is evidence of a bug or changed assumption; do not replace assertions with unconditional success.
- **State-dependent rerun:** archive old `lab/` and `evidence/` directories, recreate files, and run baseline → failure → recovery in order. Checkpoint examples intentionally retain state across those commands.

## Verification

In a reproducible environment, simulate a situation in which a compatible change is published before the consumer updates; verify both deployment orders and locate affected consumers. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
