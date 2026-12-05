# 024. Scalable integration pipeline

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 024
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/024-scalable-integration-pipeline/README.md).

## What to do

Design a parameterized pipeline with caching, parallelism, and mandatory controls as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A shared library change must test Checkout and Billing even when neither service file changes. You will compute transitive dependents and execute actual consumer assertions in a local pipeline. A third unrelated service verifies that selection is based on dependencies rather than running everything indiscriminately.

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
cd python/01-principal-devops-platform-cicd/024-scalable-integration-pipeline
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/graph.json`**

```bash
mkdir -p lab
cat > lab/graph.json <<'LABFILE'
{
  "shared": [],
  "checkout": [
    "shared"
  ],
  "billing": [
    "shared"
  ],
  "unrelated": []
}
LABFILE
```

**`lab/library.json`**

```bash
mkdir -p lab
cat > lab/library.json <<'LABFILE'
{
  "result_field": "queue_name"
}
LABFILE
```

**`lab/pipeline.py`**

```bash
mkdir -p lab
cat > lab/pipeline.py <<'LABFILE'
import json,sys
from pathlib import Path
graph=json.loads(Path('lab/graph.json').read_text()); affected=set(sys.argv[1:])
while True:
    expanded=affected|{name for name,deps in graph.items() if set(deps)&affected}
    if expanded==affected: break
    affected=expanded
field=json.loads(Path('lab/library.json').read_text())['result_field']
results={name:(field=='queue_name' if name=='billing' else True) for name in sorted(affected) if name!='shared'}
print(json.dumps({'affected':sorted(affected),'test_results':results,'promote':all(results.values())},indent=2))
sys.exit(0 if all(results.values()) else 2)
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Run the baseline for a library change

The expansion walks reverse dependency edges until no new service is found.

```bash
python3 lab/pipeline.py shared | tee evidence/baseline.json
```

**Expected result:** Checkout and Billing are selected, unrelated is absent, and promotion is allowed.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Break a consumer without editing its files

Change only the library contract from queue_name to queue_id.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
Path("lab/library.json").write_text(json.dumps({"result_field":"queue_id"}))
PYCODE
if python3 lab/pipeline.py shared > evidence/blocked.json; then exit 1; fi
```

**Expected result:** Billing assertion fails and promote is false even though Billing itself was unchanged.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Repair the shared contract and compare narrow selection

Restore compatibility, then request a service-only run to see the selection difference.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
Path("lab/library.json").write_text(json.dumps({"result_field":"queue_name"}))
PYCODE
python3 lab/pipeline.py shared | tee evidence/repaired.json
python3 lab/pipeline.py unrelated | tee evidence/unrelated.json
```

**Expected result:** Both consumers pass after repair; an unrelated-only change selects only unrelated.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare an explicit graph with Nx affected selection. This local gate does not implement parallelism or caches: before adding either, include dependency locks, toolchain version, source/configuration hashes, and trust boundary in cache keys. Measure cold/warm runs and prove failed mandatory jobs always block promotion.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a shared library change affects services that were not modified; select tests for dependent services and reject promotion when incompatibility is detected. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
