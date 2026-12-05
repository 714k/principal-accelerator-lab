# 036. AI data governance

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 036
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/03-principal-ai-systems-llmops/036-ai-data-governance/README.md).

## What to do

Design lineage, consent, retention, and ownership for training and evaluation data as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A source used in Support evaluation loses authorization after Sales builds derived artifacts. You will traverse an explicit lineage graph, remove revoked rows, and require every affected derived artifact to be rebuilt before accepting the new evaluation state.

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
cd python/03-principal-ai-systems-llmops/036-ai-data-governance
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
    "why": "Track two authorized source rows.",
    "input": {
      "rows": [
        {
          "id": "s-row",
          "source": "s1"
        },
        {
          "id": "m-row",
          "source": "m1"
        }
      ],
      "revoked": [],
      "lineage": {
        "dataset": [
          "s1",
          "m1"
        ],
        "evaluation": [
          "dataset"
        ],
        "index": [
          "dataset"
        ]
      },
      "purge": true,
      "rebuilt": []
    },
    "expected": {
      "remaining_rows": [
        "s-row",
        "m-row"
      ],
      "affected_artifacts": [],
      "pending_rebuild": []
    }
  },
  "failure": {
    "why": "Revoke s1 but leave its row and derived artifacts.",
    "input": {
      "rows": [
        {
          "id": "s-row",
          "source": "s1"
        },
        {
          "id": "m-row",
          "source": "m1"
        }
      ],
      "revoked": [
        "s1"
      ],
      "lineage": {
        "dataset": [
          "s1",
          "m1"
        ],
        "evaluation": [
          "dataset"
        ],
        "index": [
          "dataset"
        ]
      },
      "purge": false,
      "rebuilt": []
    },
    "expected": {
      "remaining_rows": [
        "s-row",
        "m-row"
      ],
      "affected_artifacts": [
        "dataset",
        "evaluation",
        "index"
      ],
      "pending_rebuild": [
        "dataset",
        "evaluation",
        "index"
      ]
    }
  },
  "recovery": {
    "why": "Purge the row and record all rebuilt derived artifacts.",
    "input": {
      "rows": [
        {
          "id": "s-row",
          "source": "s1"
        },
        {
          "id": "m-row",
          "source": "m1"
        }
      ],
      "revoked": [
        "s1"
      ],
      "lineage": {
        "dataset": [
          "s1",
          "m1"
        ],
        "evaluation": [
          "dataset"
        ],
        "index": [
          "dataset"
        ]
      },
      "purge": true,
      "rebuilt": [
        "dataset",
        "evaluation",
        "index"
      ]
    },
    "expected": {
      "remaining_rows": [
        "m-row"
      ],
      "affected_artifacts": [
        "dataset",
        "evaluation",
        "index"
      ],
      "pending_rebuild": []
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
    affected=set(x['revoked']);changed=True
    while changed:
        previous=set(affected)
        affected|={name for name,deps in x['lineage'].items() if set(deps)&affected}
        changed=affected!=previous
    derived=sorted(affected-set(x['revoked']))
    rows=[r['id'] for r in x['rows'] if not x['purge'] or r['source'] not in x['revoked']]
    return {'remaining_rows':rows,'affected_artifacts':derived,'pending_rebuild':sorted(set(derived)-set(x['rebuilt']))}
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

Track two authorized source rows.

```bash
python3 lab/run.py baseline | tee evidence/baseline.json
```

**Expected result:** the `result` object matches the baseline `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "remaining_rows": [
    "s-row",
    "m-row"
  ],
  "affected_artifacts": [],
  "pending_rebuild": []
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 4. Run the failure case

Revoke s1 but leave its row and derived artifacts.

```bash
python3 lab/run.py failure | tee evidence/failure.json
```

**Expected result:** the `result` object matches the failure `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "remaining_rows": [
    "s-row",
    "m-row"
  ],
  "affected_artifacts": [
    "dataset",
    "evaluation",
    "index"
  ],
  "pending_rebuild": [
    "dataset",
    "evaluation",
    "index"
  ]
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 5. Run the recovery case

Purge the row and record all rebuilt derived artifacts.

```bash
python3 lab/run.py recovery | tee evidence/recovery.json
```

**Expected result:** the `result` object matches the recovery `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "remaining_rows": [
    "m-row"
  ],
  "affected_artifacts": [
    "dataset",
    "evaluation",
    "index"
  ],
  "pending_rebuild": []
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 6. Review scope, trade-offs, and additional checks

Compare manual source inventories with artifact-level lineage. Rebuilt is trusted fixture evidence, not proof of an actual rebuild; bind real output hashes and evaluation results to the new dataset revision. Include backups, caches, retained logs, and deletion audit in the data-owner review.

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

In a reproducible environment, simulate a situation in which a source loses authorization after inclusion in an evaluation dataset; identify affected artifacts and carry out traceable removal and reevaluation. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
