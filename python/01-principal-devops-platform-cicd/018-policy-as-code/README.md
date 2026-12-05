# 018. Policy as code

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 018
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/018-policy-as-code/README.md).

## What to do

Design a library of security policies and time-limited exceptions as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A shared template requests public exposure and Billing needs a temporary exception. You will evaluate versioned policy data with explicit rule IDs, scoped exceptions, approval, and an injected evaluation clock. The local evaluator is intentionally small so you can inspect every decision.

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
cd python/01-principal-devops-platform-cicd/018-policy-as-code
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/request.json`**

```bash
mkdir -p lab
cat > lab/request.json <<'LABFILE'
{
  "team": "billing",
  "resource": "api",
  "public": true,
  "owner": "billing-owner"
}
LABFILE
```

**`lab/exception.json`**

```bash
mkdir -p lab
cat > lab/exception.json <<'LABFILE'
{
  "rule": "deny-public",
  "team": "billing",
  "resource": "api",
  "approver": "security-owner",
  "expires": 130
}
LABFILE
```

**`lab/policy.py`**

```bash
mkdir -p lab
cat > lab/policy.py <<'LABFILE'
import json,sys
from pathlib import Path
clock=int(sys.argv[1]); use_exception=sys.argv[2]=='exception'
r=json.loads(Path('lab/request.json').read_text())
e=json.loads(Path('lab/exception.json').read_text()) if use_exception else {}
violations=[]
if not r.get('owner'): violations.append('require-owner')
if r.get('public'): violations.append('deny-public')
exempt=[]
if e.get('approver') and e.get('team')==r['team'] and e.get('resource')==r['resource'] and clock<e.get('expires',0):
    exempt=[v for v in violations if v==e.get('rule')]
denied=sorted(set(violations)-set(exempt))
print(json.dumps({'policy_version':'v1','clock':clock,'violations':violations,'exempt':exempt,'denied':denied,'allowed':not denied}))
sys.exit(bool(denied))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Reject the invalid shared template

Evaluate without an exception first so you know the rule actually detects the violation.

```bash
if python3 lab/policy.py 110 none > evidence/denied.json; then exit 1; fi
```

**Expected result:** deny-public appears in denied and allowed is false.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Apply the approved scoped exception

The exception matches one team, resource, and rule; it cannot disable all controls.

```bash
python3 lab/policy.py 110 exception | tee evidence/approved.json
if python3 lab/policy.py 130 exception > evidence/expired.json; then exit 1; fi
```

**Expected result:** The request passes at 110 and fails at expiry 130.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Show that an exception does not hide another violation

Remove ownership while keeping the public-exposure exception valid.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/request.json"); x=json.loads(p.read_text()); x["owner"]=""; p.write_text(json.dumps(x))
PYCODE
if python3 lab/policy.py 110 exception > evidence/other-rule.json; then exit 1; fi
cat evidence/other-rule.json
```

**Expected result:** deny-public is exempt but require-owner still blocks the resource.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare this evaluator with OPA/Conftest and preserve the same fixtures when migrating. Authenticate real approvals outside requester-controlled JSON. Add a policy-version field to each decision and compare deployed bundle hashes with the approved bundle to detect drift.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a public template violates a rule and a team requests an exception; block the violation and demonstrate exception approval, traceability, and expiration. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
