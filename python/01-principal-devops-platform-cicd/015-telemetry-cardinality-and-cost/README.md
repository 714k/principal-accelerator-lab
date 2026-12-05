# 015. Telemetry cardinality and cost

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 015
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/015-telemetry-cardinality-and-cost/README.md).

## What to do

Design per-tenant budgets for time series, retention, and sampling as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout accidentally adds request_id to every metric, creating one time series per request. Billing uses bounded route/status labels. You will generate actual label tuples, measure their cardinality, and remove only the unbounded label while keeping team ownership and error signals.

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
cd python/01-principal-devops-platform-cicd/015-telemetry-cardinality-and-cost
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/cardinality.py`**

```bash
mkdir -p lab
cat > lab/cardinality.py <<'LABFILE'
import json,sys
mode=sys.argv[1]; records=[]
for team in ['checkout','billing']:
    for i in range(1000):
        labels={'team':team,'route':'/pay','status':'error' if i%10==0 else 'ok'}
        if team=='checkout': labels['request_id']=str(i)
        if mode=='filtered': labels.pop('request_id',None)
        records.append(labels)
series={team:{tuple(sorted(x.items())) for x in records if x['team']==team} for team in ['checkout','billing']}
counts={k:len(v) for k,v in series.items()}
print(json.dumps({'series_by_team':counts,'budget':10,
 'over_budget':[k for k,v in counts.items() if v>10],
 'error_samples':sum(x['status']=='error' for x in records),
 'estimated_units_per_hour':{k:v*60 for k,v in counts.items()}},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Generate the cardinality failure

A series is identified by its complete label tuple, not by the number of metric names.

```bash
python3 lab/cardinality.py raw | tee evidence/raw.json
```

**Expected result:** Checkout creates 1,000 series; Billing creates two. Checkout exceeds the ten-series budget.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Filter the unbounded dimension

Only request_id is removed. Preserve team attribution and the ok/error distinction.

```bash
python3 lab/cardinality.py filtered | tee evidence/filtered.json
```

**Expected result:** Each team has two series and all 200 error samples remain represented.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Compare cost without inventing billing prices

The units are a synthetic cost proxy: active series × 60 intervals.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
a=json.loads(Path("evidence/raw.json").read_text()); b=json.loads(Path("evidence/filtered.json").read_text())
assert a["error_samples"]==b["error_samples"]
assert b["series_by_team"]["checkout"]==2
print("CHECKOUT SERIES REDUCTION",a["series_by_team"]["checkout"]/b["series_by_team"]["checkout"])
PYCODE
```

**Expected result:** Checkout cardinality falls by a factor of 500. Estimated units are not currency or measured backend storage.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare dropping labels at instrumentation versus Collector/backend ingestion. A real backend retains old series until its staleness/retention rules apply; the filtered set does not prove immediate storage reclamation. Record per-team retention and trace-sampling policy separately from metric label filtering.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a dynamic label multiplies cardinality; limit growth, preserve critical signals, and attribute cost by team. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
