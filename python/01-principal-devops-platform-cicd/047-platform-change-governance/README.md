# 047. Platform change governance

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 047
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/047-platform-change-governance/README.md).

## What to do

Design a process for compatibility, deprecation, and change communication as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A platform API is scheduled for retirement but Billing still depends on it. You will evaluate usage, a scoped migration exception, and a fixed clock before deciding whether to retire, coexist, or block. Communication is represented by a local change record; no external message is sent.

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
cd python/01-principal-devops-platform-cicd/047-platform-change-governance
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/change.json`**

```bash
mkdir -p lab
cat > lab/change.json <<'LABFILE'
{
  "old_api": "v1",
  "new_api": "v2",
  "retire_at": 120,
  "usage": {
    "checkout": 0,
    "billing": 5
  },
  "exception": {
    "consumer": "billing",
    "owner": "billing-lead",
    "approver": "platform-lead",
    "expires": 150
  }
}
LABFILE
```

**`lab/retire.py`**

```bash
mkdir -p lab
cat > lab/retire.py <<'LABFILE'
import json,sys
from pathlib import Path
x=json.loads(Path('lab/change.json').read_text()); clock=int(sys.argv[1]); consumers=[k for k,v in x['usage'].items() if v]
e=x['exception']; valid=bool(e.get('approver')) and clock<e['expires']
covered=valid and all(k==e['consumer'] for k in consumers)
action='wait' if clock<x['retire_at'] else ('retire' if not consumers else ('coexist' if covered else 'block-and-escalate'))
print(json.dumps({'clock':clock,'remaining_consumers':consumers,'exception_valid':valid,'action':action},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Inspect the planned change and approaching deadline

At time 110 the retirement deadline has not arrived.

```bash
python3 lab/retire.py 110 | tee evidence/before-deadline.json
```

**Expected result:** The action is wait and Billing remains explicitly listed.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Evaluate coexistence and exception expiry

An approved exception keeps v1 running for Billing; expiry must not silently extend itself.

```bash
python3 lab/retire.py 130 | tee evidence/coexistence.json
python3 lab/retire.py 150 | tee evidence/expired.json
```

**Expected result:** At 130 the action is coexist; at 150 it becomes block-and-escalate, not retire while Billing still calls v1.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Migrate the remaining consumer and reconsider retirement

Usage reaches zero only after the modeled Billing migration. Retain the original change record as an audit input.

```bash
cp lab/change.json evidence/change-before-migration.json
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/change.json"); x=json.loads(p.read_text()); x["usage"]["billing"]=0; p.write_text(json.dumps(x))
PYCODE
python3 lab/retire.py 150 | tee evidence/retirement-ready.json
```

**Expected result:** The action becomes retire only when no consumer remains.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Write lab/communication.md with recipients, owner, replacement contract, deadline, migration instructions, acknowledgment, and escalation route. Compare forced retirement with bounded coexistence. In production require an observed no-usage window and contract tests; editing a usage fixture to zero is not migration evidence.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a critical team cannot migrate before an API is retired; apply an exception with an expiration date and test coexistence and gradual retirement. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
