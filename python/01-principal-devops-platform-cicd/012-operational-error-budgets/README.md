# 012. Operational error budgets

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 012
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/012-operational-error-budgets/README.md).

## What to do

Design a release policy tied to error budget consumption as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout is within its error budget; Billing has exhausted it immediately before a release. You will implement a release gate that checks telemetry freshness and a scoped, approved exception at a supplied evaluation time. All approval data is synthetic local input; the script does not contact a CI provider.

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
cd python/01-principal-devops-platform-cicd/012-operational-error-budgets
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/releases.json`**

```bash
mkdir -p lab
cat > lab/releases.json <<'LABFILE'
{
  "checkout": {
    "used": 0.3,
    "telemetry_at": 100
  },
  "billing": {
    "used": 1.2,
    "telemetry_at": 100
  }
}
LABFILE
```

**`lab/exception.json`**

```bash
mkdir -p lab
cat > lab/exception.json <<'LABFILE'
{
  "service": "billing",
  "release": "r2",
  "owner": "billing-owner",
  "approver": "platform-owner",
  "expires_at": 130
}
LABFILE
```

**`lab/gate.py`**

```bash
mkdir -p lab
cat > lab/gate.py <<'LABFILE'
import json,sys
from pathlib import Path
service,release,clock,kind=sys.argv[1:]; clock=int(clock)
x=json.loads(Path('lab/releases.json').read_text())[service]
ex=json.loads(Path('lab/exception.json').read_text()) if kind=='exception' else {}
fresh=0<=clock-x['telemetry_at']<=60
exception=bool(ex.get('approver')) and ex.get('service')==service and ex.get('release')==release and clock<ex.get('expires_at',0)
allowed=fresh and (x['used']<1 or exception)
print(json.dumps({'service':service,'release':release,'clock':clock,'fresh':fresh,
                  'budget_used':x['used'],'exception_valid':exception,'allowed':allowed}))
sys.exit(0 if allowed else 2)
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Allow a healthy service release

The clock value 110 is ten seconds after the synthetic telemetry timestamp.

```bash
python3 lab/gate.py checkout r1 110 none | tee evidence/healthy.json
```

**Expected result:** Checkout is allowed with fresh telemetry and no exception.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Block the exhausted service and scope the exception

A Billing r2 exception must not authorize r3. Capture rejected outputs without losing the rest of the walkthrough.

```bash
if python3 lab/gate.py billing r2 110 none > evidence/frozen.json; then exit 1; fi
python3 lab/gate.py billing r2 110 exception | tee evidence/approved.json
if python3 lab/gate.py billing r3 110 exception > evidence/wrong-release.json; then exit 1; fi
```

**Expected result:** The normal release is blocked, r2 passes with the exception, and r3 is blocked.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Prove expiry and stale-data behavior

At exactly expires_at, the exception is no longer valid. At clock 200 even Checkout telemetry is stale.

```bash
if python3 lab/gate.py billing r2 130 exception > evidence/expired.json; then exit 1; fi
if python3 lab/gate.py checkout r1 200 none > evidence/stale.json; then exit 1; fi
python3 lab/gate.py checkout r1 110 none | tee evidence/recovery.json
```

**Expected result:** Expired exceptions and stale telemetry both fail closed; restoring fresh healthy input allows normal operation.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare automatic freeze with an approval-based reliability-release policy. Store real approval signatures outside the editable release request in production: a requester-controlled approver string is not authentication. Record rule version and decision inputs before wiring this gate into a deployment pipeline.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a service exhausts its budget before a high-priority release; block or authorize the release through an audited exception and verify its expiration. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
