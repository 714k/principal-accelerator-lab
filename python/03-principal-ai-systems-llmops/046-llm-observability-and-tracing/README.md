# 046. LLM observability and tracing

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 046
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/03-principal-ai-systems-llmops/046-llm-observability-and-tracing/README.md).

## What to do

Design a trace schema by request, model, retrieval, and tool with data redaction as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

An incorrect Support answer traverses retrieval, an external model, and validation; Sales shares the trace contract. You will construct allowlisted stage spans with versions and latency, identify the validation failure, and avoid copying raw prompts or tool errors into evidence.

## Tools and prerequisites

Use **Python 3.11+**, Bash, and a text editor. All imports are from the standard library; no API key, model download, pip dependency, or paid provider is required. [Install Python](https://www.python.org/downloads/). On Ubuntu/WSL, if Python is missing, run:

```bash
sudo apt-get update
sudo apt-get install -y python3 python3-venv
```

Run `bash` first if your terminal uses another shell. Start at the repository root for step 1. Every later command uses the same exercise directory; do not `cd lab`, because evidence paths and persistent data are relative to the exercise.

## Guided lab

### 1. Create an isolated workspace

These commands create the files you will use; no lab implementation is assumed to exist already. For a fresh rerun, move old `lab/` and `evidence/` aside rather than mixing state from earlier attempts.

```bash
cd python/03-principal-ai-systems-llmops/046-llm-observability-and-tracing
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3,11), "Python 3.11+ required"'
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
    "why": "Trace a healthy sequential path.",
    "input": {
      "trace_id": "t1",
      "stages": [
        {
          "name": "retrieval",
          "version": "i1",
          "latency_ms": 10,
          "status": "ok"
        },
        {
          "name": "model",
          "version": "m1",
          "latency_ms": 30,
          "status": "ok"
        },
        {
          "name": "validation",
          "version": "v1",
          "latency_ms": 5,
          "status": "ok"
        }
      ]
    },
    "expected": {
      "trace_id": "t1",
      "spans": [
        {
          "name": "retrieval",
          "version": "i1",
          "latency_ms": 10,
          "status": "ok"
        },
        {
          "name": "model",
          "version": "m1",
          "latency_ms": 30,
          "status": "ok"
        },
        {
          "name": "validation",
          "version": "v1",
          "latency_ms": 5,
          "status": "ok"
        }
      ],
      "total_model_ms": 45,
      "failed_stages": []
    }
  },
  "failure": {
    "why": "Find an unsupported-answer failure without logging private fields.",
    "input": {
      "trace_id": "t2",
      "stages": [
        {
          "name": "model",
          "version": "m2",
          "latency_ms": 20,
          "status": "ok",
          "raw_prompt": "LAB_SECRET"
        },
        {
          "name": "validation",
          "version": "v1",
          "latency_ms": 5,
          "status": "failed",
          "raw_error": "synthetic@example.invalid"
        }
      ]
    },
    "expected": {
      "trace_id": "t2",
      "spans": [
        {
          "name": "model",
          "version": "m2",
          "latency_ms": 20,
          "status": "ok"
        },
        {
          "name": "validation",
          "version": "v1",
          "latency_ms": 5,
          "status": "failed"
        }
      ],
      "total_model_ms": 25,
      "failed_stages": [
        "validation"
      ]
    }
  },
  "recovery": {
    "why": "Return to the verified model configuration.",
    "input": {
      "trace_id": "t3",
      "stages": [
        {
          "name": "model",
          "version": "m1",
          "latency_ms": 30,
          "status": "ok"
        },
        {
          "name": "validation",
          "version": "v1",
          "latency_ms": 5,
          "status": "ok"
        }
      ]
    },
    "expected": {
      "trace_id": "t3",
      "spans": [
        {
          "name": "model",
          "version": "m1",
          "latency_ms": 30,
          "status": "ok"
        },
        {
          "name": "validation",
          "version": "v1",
          "latency_ms": 5,
          "status": "ok"
        }
      ],
      "total_model_ms": 35,
      "failed_stages": []
    }
  }
}
LABFILE
```

**`lab/experiment.py`**

```bash
mkdir -p lab
cat > lab/experiment.py <<'LABFILE'
def evaluate(x):
    spans=[{k:stage[k] for k in ['name','version','latency_ms','status']} for stage in x['stages']]
    return {'trace_id':x['trace_id'],'spans':spans,'total_model_ms':sum(s['latency_ms'] for s in spans),
            'failed_stages':[s['name'] for s in spans if s['status']=='failed']}
LABFILE
```

**`lab/run.py`**

```bash
mkdir -p lab
cat > lab/run.py <<'LABFILE'
import copy,json,sys,time
from pathlib import Path
from experiment import evaluate
mode=sys.argv[1] if len(sys.argv)>1 else 'baseline'
scenarios=json.loads((Path(__file__).parent/'scenarios.json').read_text())
if mode not in scenarios:raise SystemExit('Use baseline, failure, or recovery')
case=scenarios[mode];started=time.perf_counter()
result=evaluate(copy.deepcopy(case['input']))
assert result==case['expected'], f"Expected {case['expected']!r}; observed {result!r}"
print(json.dumps({'mode':mode,'result':result,'duration_ms':round((time.perf_counter()-started)*1000,3),'fixture_matched':True},indent=2))
LABFILE
```

In `lab/scenarios.json`, each mode has an `input` and an independently specified `expected` result. The implementation reads only `input`; the runner compares its output with `expected`. Change the input to investigate a new case, and derive the expected result from the written contract rather than copying program output. The reported duration measures this local run only.

A successful **failure** run means the documented failure/rejection was reproduced and matched its assertion. It does not approve a vulnerable behavior for deployment. Unexpected outcomes exit nonzero and, with `pipefail`, stop the walkthrough.

### 3. Run the baseline case

Trace a healthy sequential path.

```bash
python3 lab/run.py baseline | tee evidence/baseline.json
```

**Expected result:** the `result` object matches the baseline `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "trace_id": "t1",
  "spans": [
    {
      "name": "retrieval",
      "version": "i1",
      "latency_ms": 10,
      "status": "ok"
    },
    {
      "name": "model",
      "version": "m1",
      "latency_ms": 30,
      "status": "ok"
    },
    {
      "name": "validation",
      "version": "v1",
      "latency_ms": 5,
      "status": "ok"
    }
  ],
  "total_model_ms": 45,
  "failed_stages": []
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 4. Run the failure case

Find an unsupported-answer failure without logging private fields.

```bash
python3 lab/run.py failure | tee evidence/failure.json
```

**Expected result:** the `result` object matches the failure `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "trace_id": "t2",
  "spans": [
    {
      "name": "model",
      "version": "m2",
      "latency_ms": 20,
      "status": "ok"
    },
    {
      "name": "validation",
      "version": "v1",
      "latency_ms": 5,
      "status": "failed"
    }
  ],
  "total_model_ms": 25,
  "failed_stages": [
    "validation"
  ]
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 5. Run the recovery case

Return to the verified model configuration.

```bash
python3 lab/run.py recovery | tee evidence/recovery.json
```

**Expected result:** the `result` object matches the recovery `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "trace_id": "t3",
  "spans": [
    {
      "name": "model",
      "version": "m1",
      "latency_ms": 30,
      "status": "ok"
    },
    {
      "name": "validation",
      "version": "v1",
      "latency_ms": 5,
      "status": "ok"
    }
  ],
  "total_model_ms": 35,
  "failed_stages": []
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 6. Review scope, trade-offs, and additional checks

Compare allowlisted spans with logging full requests/responses. These are sequential synthetic durations; real parallel traces need parent/span IDs and critical-path timing. A failed validator identifies where the issue was detected, not automatically which upstream component caused it. Record prompt/dataset/tool versions and safe evidence references.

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

In a reproducible environment, simulate a situation in which an incorrect response passes through several steps and an external provider; reconstruct versions, latencies, and decisions without logging prohibited data. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
