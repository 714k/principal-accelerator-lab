# 040. Streaming and cancellation

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 040
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/03-principal-ai-systems-llmops/040-streaming-and-cancellation/README.md).

## What to do

Design a contract for partial events, cancellation, and final state in streaming responses as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A Support stream disconnects after partial text while a Sales-owned tool stage is still running. You will run a real asyncio task, propagate cancellation, and keep terminal state explicitly incomplete. The only side effect is a local counter.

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
cd python/03-principal-ai-systems-llmops/040-streaming-and-cancellation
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
    "why": "Finish both stream and tool normally.",
    "input": {
      "disconnect": false,
      "cancel_tool": true
    },
    "expected": {
      "text": "Hello world",
      "state": "complete",
      "tool_effects": 1,
      "tool_cancelled": false
    }
  },
  "failure": {
    "why": "Lose the stream but let the tool finish silently.",
    "input": {
      "disconnect": true,
      "cancel_tool": false
    },
    "expected": {
      "text": "Hello",
      "state": "incomplete",
      "tool_effects": 1,
      "tool_cancelled": false
    }
  },
  "recovery": {
    "why": "Propagate cancellation before the tool commits.",
    "input": {
      "disconnect": true,
      "cancel_tool": true
    },
    "expected": {
      "text": "Hello",
      "state": "incomplete",
      "tool_effects": 0,
      "tool_cancelled": true
    }
  }
}
LABFILE
```

**`lab/experiment.py`**

```bash
mkdir -p lab
cat > lab/experiment.py <<'LABFILE'
import asyncio
from contextlib import suppress

def evaluate(x):
    async def run():
        effects=0;chunks=[]
        async def tool():
            nonlocal effects
            await asyncio.sleep(.03);effects+=1
        task=asyncio.create_task(tool())
        for chunk in ['Hello',' world']:
            chunks.append(chunk);await asyncio.sleep(0)
            if x['disconnect']:break
        if x['disconnect'] and x['cancel_tool']:
            task.cancel()
            with suppress(asyncio.CancelledError):await task
        else:await task
        return {'text':''.join(chunks),'state':'incomplete' if x['disconnect'] else 'complete','tool_effects':effects,'tool_cancelled':task.cancelled()}
    return asyncio.run(run())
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

Finish both stream and tool normally.

```bash
python3 lab/run.py baseline | tee evidence/baseline.json
```

**Expected result:** the `result` object matches the baseline `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "text": "Hello world",
  "state": "complete",
  "tool_effects": 1,
  "tool_cancelled": false
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 4. Run the failure case

Lose the stream but let the tool finish silently.

```bash
python3 lab/run.py failure | tee evidence/failure.json
```

**Expected result:** the `result` object matches the failure `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "text": "Hello",
  "state": "incomplete",
  "tool_effects": 1,
  "tool_cancelled": false
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 5. Run the recovery case

Propagate cancellation before the tool commits.

```bash
python3 lab/run.py recovery | tee evidence/recovery.json
```

**Expected result:** the `result` object matches the recovery `expected` object in `lab/scenarios.json` and `fixture_matched` is true. Specifically:

```json
{
  "text": "Hello",
  "state": "incomplete",
  "tool_effects": 0,
  "tool_cancelled": true
}
```

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 6. Review scope, trade-offs, and additional checks

Compare cooperative cancellation with independently committed tool operations. Cancellation cannot reverse a completed side effect or text already displayed. Bind reconnect/retry to the same operation ID, expose incomplete versus completed events explicitly, and reconcile unknown tool outcomes rather than repeating them.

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

In a reproducible environment, simulate a situation in which the connection drops after partial text is emitted and before a tool completes; mark the result as incomplete, cancel work where safe, and avoid duplicate effects. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
