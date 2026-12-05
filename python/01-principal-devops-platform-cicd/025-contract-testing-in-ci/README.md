# 025. Contract testing in CI

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 025
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/025-contract-testing-in-ci/README.md).

## What to do

Design a registry and execution process for provider-consumer contracts as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

The provider is a Python function returning a provisioning response. Checkout and Billing assert different fields against that actual function output. You will store deployed-consumer expectations separately, reject a breaking provider, and migrate Billing before retiring its old field. This is a transparent local alternative to a Pact Broker exercise.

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
cd python/01-principal-devops-platform-cicd/025-contract-testing-in-ci
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/contracts.json`**

```bash
mkdir -p lab
cat > lab/contracts.json <<'LABFILE'
{
  "checkout": [
    "quota"
  ],
  "billing": [
    "queue_name"
  ]
}
LABFILE
```

**`lab/verify.py`**

```bash
mkdir -p lab
cat > lab/verify.py <<'LABFILE'
import json,sys
from pathlib import Path
version=sys.argv[1]
def provider(version):
    if version=='v1': return {'queue_name':'orders','quota':10}
    if version=='v2': return {'queue_id':'q-1','quota':10}
    if version=='bridge': return {'queue_name':'orders','queue_id':'q-1','quota':10}
    raise ValueError('unsupported provider version')
actual=provider(version); contracts=json.loads(Path('lab/contracts.json').read_text())
results={consumer:all(field in actual for field in fields) for consumer,fields in contracts.items()}
print(json.dumps({'provider_version':version,'response':actual,'consumers':results,'can_deploy':all(results.values())},indent=2))
sys.exit(0 if all(results.values()) else 2)
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Verify the currently deployed consumers

The same provider response is checked against both consumers expectations.

```bash
python3 lab/verify.py v1 | tee evidence/v1.json
```

**Expected result:** Both consumers pass and can_deploy is true.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Reject the breaking provider and accept the bridge

The bridge keeps both names temporarily instead of requiring synchronized releases.

```bash
if python3 lab/verify.py v2 > evidence/v2-blocked.json; then exit 1; fi
python3 lab/verify.py bridge | tee evidence/coexistence.json
```

**Expected result:** Billing blocks v2 while the bridge passes both contracts.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Migrate Billing and test the new rollback boundary

Change the consumer contract only after its code is assumed migrated in this local exercise.

```bash
cp lab/contracts.json evidence/old-contracts.json
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/contracts.json"); x=json.loads(p.read_text()); x["billing"]=["queue_id"]; p.write_text(json.dumps(x))
PYCODE
python3 lab/verify.py v2 | tee evidence/v2-allowed.json
python3 lab/verify.py bridge | tee evidence/rollback-compatible.json
if python3 lab/verify.py v1 > evidence/v1-no-longer-safe.json; then exit 1; fi
```

**Expected result:** After migration v2 and bridge are safe; v1 is no longer a compatible rollback target for the new Billing contract.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare this matrix with Pact can-i-deploy using recorded deployed versions. Consumer expectations must come from tests of real consumer behavior, not provider-authored guesses. Extend fixtures for types, errors, missing verification results, and versioned deployments before adopting the gate.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a provider removes a field that is still in use; block the change and allow compatible migration between versions. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
