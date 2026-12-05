# 013. Federated observability

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 013
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/013-federated-observability/README.md).

## What to do

Design a standard for traces, metrics, and logs with cross-team correlation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A Checkout request calls Pricing, which calls Billing. Teams need one trace across all three hops. You will create span and log records for a real in-process call chain, deliberately drop the propagated trace ID at the middle hop, and detect the break. Network transport/export is outside this first lab.

## Tools and prerequisites

Python 3.11+ and Bash (Linux, macOS, or WSL2). The program uses only the Python standard library; no pip packages, cloud account, or container runtime are required. Use your text editor to inspect the files created below. [Python downloads](https://www.python.org/downloads/).

The shell examples use Bash. If your terminal uses another shell, run `bash` first. On Windows run them inside WSL2. Open a terminal at the repository root before step 1; do not run the commands from another exercise directory. Keep the repository documentation in English when recording your results.

If Python is missing on Ubuntu/WSL, install it once, then reopen the terminal:

```bash
sudo apt-get update
sudo apt-get install -y python3 python3-venv
```

## Guided lab

### 1. Create the workspace and check tools

Run this block once **from the repository root**. Every later command runs from the resulting exercise directory. `lab/` contains the inputs and prototype; `evidence/` contains observed outputs. For a fresh rerun, move an existing `lab/` aside first; several examples deliberately keep state between commands.

```bash
cd python/01-principal-devops-platform-cicd/013-federated-observability
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/trace.py`**

```bash
mkdir -p lab
cat > lab/trace.py <<'LABFILE'
import json,sys,uuid
mode=sys.argv[1]; root=uuid.uuid4().hex; spans=[]; logs=[]
def call(name,trace,parent=None):
    span=uuid.uuid4().hex[:16]
    spans.append({'service':name,'trace_id':trace,'span_id':span,'parent_span_id':parent})
    logs.append({'service':name,'trace_id':trace,'span_id':span,'message':'request handled'})
    return span
checkout=call('checkout',root)
pricing=call('pricing',root,checkout)
propagated=uuid.uuid4().hex if mode=='broken' else root
call('billing',propagated,pricing if mode!='broken' else None)
linked=[s for s in spans if s['trace_id']==root]
print(json.dumps({'root_trace':root,'complete':len(linked)==3,'spans':spans,'logs':logs},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Produce a complete chain

Each child receives the same trace ID and its immediate parent span ID.

```bash
python3 lab/trace.py healthy | tee evidence/baseline.json
```

**Expected result:** complete is true; three services share one trace_id and have parent/child span links.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Drop propagation before Billing

The broken mode starts a new trace at the last hop, reproducing missing context without requiring an external backend.

```bash
python3 lab/trace.py broken | tee evidence/broken.json
```

**Expected result:** complete is false; Billing logs and span belong to another trace.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Restore propagation and verify correlation

Use explicit assertions over exported records, not a screenshot alone.

```bash
python3 lab/trace.py healthy > evidence/repaired.json
python3 - <<'PYCODE'
import json
from pathlib import Path
x=json.loads(Path("evidence/repaired.json").read_text()); assert x["complete"]
assert len({s["trace_id"] for s in x["spans"]})==1
assert all(any(l["span_id"]==s["span_id"] for l in x["logs"]) for s in x["spans"])
print("ALL THREE HOPS AND LOGS CORRELATE")
PYCODE
```

**Expected result:** The assertions prove span/log linkage for all hops; generated IDs will differ on each run.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

For the HTTP integration, use OpenTelemetry instrumentation to inject/extract W3C traceparent at each client/server boundary, then export through a Collector. This record model does not demonstrate HTTP header propagation. Compare automatic instrumentation with explicit context handling in the ADR.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a request crosses three services with a missing identifier; detect the break in traceability and correlate a complete request. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
