# 010. Dependencies and cascading failures

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 010
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/010-dependencies-and-cascading-failures/README.md).

## What to do

Design a dependency map and isolation, timeout, and retry policies as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A shared database slowdown causes Checkout and Billing clients to retry. If every request gets four attempts, the retry load can exceed dependency capacity. This executable model computes attempts, deadline cost, and reserved capacity; it intentionally avoids waiting for a real database outage.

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
cd python/01-principal-devops-platform-cicd/010-dependencies-and-cascading-failures
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/policy.json`**

```bash
mkdir -p lab
cat > lab/policy.json <<'LABFILE'
{
  "requests": {
    "checkout": 20,
    "billing": 20
  },
  "dependency_capacity": 100,
  "attempt_ms": 150,
  "deadline_ms": 400,
  "unsafe_attempts": 4,
  "safe_attempts": 2,
  "checkout_reservation": 50
}
LABFILE
```

**`lab/retries.py`**

```bash
mkdir -p lab
cat > lab/retries.py <<'LABFILE'
import json,sys
from pathlib import Path
s=json.loads(Path('lab/policy.json').read_text()); safe=sys.argv[1]=='bounded'
attempts=min(s['safe_attempts'],s['deadline_ms']//s['attempt_ms']) if safe else s['unsafe_attempts']
load={k:v*attempts for k,v in s['requests'].items()}
if safe:
    accepted_checkout=min(load['checkout'],s['checkout_reservation'])
    accepted_billing=min(load['billing'],s['dependency_capacity']-accepted_checkout)
else:
    ratio=min(1,s['dependency_capacity']/sum(load.values()))
    accepted_checkout=load['checkout']*ratio; accepted_billing=load['billing']*ratio
print(json.dumps({'attempts_per_request':attempts,'dependency_attempts':load,
 'total_attempts':sum(load.values()),'worst_case_ms':attempts*s['attempt_ms'],
 'deadline_met':attempts*s['attempt_ms']<=s['deadline_ms'],
 'admitted':{'checkout':accepted_checkout,'billing':accepted_billing}},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Measure the unsafe retry amplification

Each initial request contributes four dependency attempts, regardless of its remaining deadline.

```bash
python3 lab/retries.py unsafe | tee evidence/unsafe.json
```

**Expected result:** Forty requests become 160 attempts; modeled latency is 600 ms against a 400 ms deadline.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Bound attempts by the end-to-end deadline

The safe path limits attempts and reserves critical capacity before allocating Billing work.

```bash
python3 lab/retries.py bounded | tee evidence/bounded.json
```

**Expected result:** The dependency receives 80 attempts and worst-case latency is 300 ms. Checkout can use its required 40 reserved attempts.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Test recovery at normal request cost

Reset the attempt duration to a healthy value and rerun the same bounded policy.

```bash
cp lab/policy.json evidence/failure-policy.json
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/policy.json"); s=json.loads(p.read_text()); s["attempt_ms"]=20; p.write_text(json.dumps(s))
PYCODE
python3 lab/retries.py bounded | tee evidence/recovery.json
```

**Expected result:** Worst-case cost becomes 40 ms. Attempts remain capped; recovery does not authorize an unlimited retry burst.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

This arithmetic does not prove successful database operations. Add a timestamped request ledger in a live client, propagate deadlines, retry only idempotent operations, and compare observed attempts with this model. Compare retry ownership at the application layer and proxy layer before choosing a policy.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a slow database triggers a retry storm; limit concurrency and retries and keep the critical service within its budget. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
