# 025. RAG chunking and metadata

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 025
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/03-principal-ai-systems-llmops/025-rag-chunking-and-metadata/README.md).

## What to do

Design a chunking and metadata strategy based on structure and permissions as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

The refund answer spans two chunks, but one chunk is private to Support while Sales can read only public data. You will authorize chunks before assembling context and abstain when the authorized context lacks the answer.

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
cd python/03-principal-ai-systems-llmops/025-rag-chunking-and-metadata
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
    "why": "Assemble two public neighboring chunks.",
    "input": {
      "scopes": [
        "public"
      ],
      "chunks": [
        {
          "id": "title",
          "scope": "public",
          "text": "Refund period"
        },
        {
          "id": "value",
          "scope": "public",
          "answer": "30 days"
        }
      ]
    },
    "expected": {
      "context_ids": [
        "title",
        "value"
      ],
      "answer": "30 days",
      "state": "answer"
    }
  },
  "failure": {
    "why": "Deny the private neighbor before context assembly.",
    "input": {
      "scopes": [
        "public"
      ],
      "chunks": [
        {
          "id": "title",
          "scope": "public",
          "text": "Refund period"
        },
        {
          "id": "value",
          "scope": "support-private",
          "answer": "30 days"
        }
      ]
    },
    "expected": {
      "context_ids": [
        "title"
      ],
      "answer": null,
      "state": "abstain"
    }
  },
  "recovery": {
    "why": "Use an authenticated Support scope when legitimately granted.",
    "input": {
      "scopes": [
        "public",
        "support-private"
      ],
      "chunks": [
        {
          "id": "title",
          "scope": "public",
          "text": "Refund period"
        },
        {
          "id": "value",
          "scope": "support-private",
          "answer": "30 days"
        }
      ]
    },
    "expected": {
      "context_ids": [
        "title",
        "value"
      ],
      "answer": "30 days",
      "state": "answer"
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
    allowed=[c for c in x['chunks'] if c['scope'] in x['scopes']]
    answer=next((c['answer'] for c in allowed if c.get('answer')),None)
    return {'context_ids':[c['id'] for c in allowed],'answer':answer,'state':'answer' if answer else 'abstain'}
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

Assemble two public neighboring chunks.

```bash
python3 lab/run.py baseline | tee evidence/baseline.json
```

**Expected result:** the `result` object matches the baseline `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "context_ids": [
    "title",
    "value"
  ],
  "answer": "30 days",
  "state": "answer"
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 4. Run the failure case

Deny the private neighbor before context assembly.

```bash
python3 lab/run.py failure | tee evidence/failure.json
```

**Expected result:** the `result` object matches the failure `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "context_ids": [
    "title"
  ],
  "answer": null,
  "state": "abstain"
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 5. Run the recovery case

Use an authenticated Support scope when legitimately granted.

```bash
python3 lab/run.py recovery | tee evidence/recovery.json
```

**Expected result:** the `result` object matches the recovery `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "context_ids": [
    "title",
    "value"
  ],
  "answer": "30 days",
  "state": "answer"
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 6. Review scope, trade-offs, and additional checks

Compare larger chunks with ACL-aware neighbor expansion. Never merge scopes merely to improve answer completeness. Record document/section boundaries, revision and ACL inheritance, and recheck actual principal grants at query time; the scopes list here is trusted fixture input.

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

In a reproducible environment, simulate a situation in which an answer requires information split across chunks with different permissions; retrieve sufficient context without crossing access boundaries. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
