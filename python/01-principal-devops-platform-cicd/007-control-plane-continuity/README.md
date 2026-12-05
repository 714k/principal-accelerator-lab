# 007. Control plane continuity

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 007
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/007-control-plane-continuity/README.md).

## What to do

Design separation between the control plane and data plane with safe degradation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A deployment controller can fail while existing workloads continue serving. You will model desired state and per-service live state as separate files and interrupt reconciliation after updating one service. The exercise makes partial state visible, then resumes idempotently from the same desired state. It is not an Argo CD availability benchmark.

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
cd python/01-principal-devops-platform-cicd/007-control-plane-continuity
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/desired.json`**

```bash
mkdir -p lab
cat > lab/desired.json <<'LABFILE'
{
  "checkout": "v2",
  "billing": "v2"
}
LABFILE
```

**`lab/live.json`**

```bash
mkdir -p lab
cat > lab/live.json <<'LABFILE'
{
  "checkout": "v1",
  "billing": "v1"
}
LABFILE
```

**`lab/reconcile.py`**

```bash
mkdir -p lab
cat > lab/reconcile.py <<'LABFILE'
import json,sys
from pathlib import Path
wanted=json.loads(Path('lab/desired.json').read_text())
live=json.loads(Path('lab/live.json').read_text())
stop=int(sys.argv[1]); changes=0
for service,version in wanted.items():
    if live.get(service)!=version:
        live[service]=version; changes+=1
        Path('lab/live.json').write_text(json.dumps(live))
        print(f'APPLIED {service}={version}')
        if stop and changes>=stop:
            print('CONTROLLER STOPPED; existing live records retained'); sys.exit(2)
print(json.dumps({'converged':live==wanted,'live':live}))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Inspect the baseline

Live versions are the data-plane snapshot. Desired versions are the next deployment. Read both before running the controller.

```bash
python3 -m json.tool lab/live.json | tee evidence/baseline.json
cp lab/live.json lab/previous.json
```

**Expected result:** Both live consumers start on v1.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Stop the controller mid-change

The numeric argument is a fault-injection limit: stop after one mutation. It is not a timeout.

```bash
if python3 lab/reconcile.py 1 > evidence/interrupted.txt; then exit 1; fi
python3 -m json.tool lab/live.json | tee evidence/partial.json
```

**Expected result:** Checkout is v2, Billing is still v1. The controller exit does not erase either live record.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Resume, then reconcile a rollback

A zero limit disables the injected interruption. Reuse the same desired state rather than starting a second competing writer.

```bash
python3 lab/reconcile.py 0 | tee evidence/resumed.json
cp lab/previous.json lab/desired.json
python3 lab/reconcile.py 0 | tee evidence/rollback.json
```

**Expected result:** The first run converges both services to v2; the rollback converges both to v1.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

The file model demonstrates reconciliation and partial updates, not traffic continuity. In a live Argo CD lab, run a timestamped HTTP probe while scaling its application controller to zero, then compare desired/live manifests before restoring it. Do not infer data-plane availability from a successful JSON comparison.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which the deployment manager stops responding during a deployment; maintain existing traffic and resume or roll back without leaving a partial configuration. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
