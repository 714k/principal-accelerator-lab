# 020. Zero-downtime secret rotation

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 020
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/020-zero-downtime-secret-rotation/README.md).

## What to do

Design a rotation protocol with coexistence and progressive revocation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Two consumers authenticate with credential v1. Rotation introduces v2 while v1 remains valid, then revokes v1 only after both consumers move. You will implement a credential-version registry and a request check. Values are version labels, never real passwords; the registry models the authentication decision.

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
cd python/01-principal-devops-platform-cicd/020-zero-downtime-secret-rotation
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/registry.json`**

```bash
mkdir -p lab
cat > lab/registry.json <<'LABFILE'
{
  "valid": [
    "v1"
  ],
  "consumers": {
    "checkout": "v1",
    "billing": "v1"
  }
}
LABFILE
```

**`lab/rotate.py`**

```bash
mkdir -p lab
cat > lab/rotate.py <<'LABFILE'
import json,sys
from pathlib import Path
p=Path('lab/registry.json'); s=json.loads(p.read_text()); mode=sys.argv[1]
if mode=='issue': s['valid']=['v1','v2']
if mode=='checkout': s['consumers']['checkout']='v2'
if mode=='billing': s['consumers']['billing']='v2'
if mode=='revoke':
    lagging=[k for k,v in s['consumers'].items() if v!='v2']
    if lagging:
        print(json.dumps({'revoked':False,'lagging':lagging})); sys.exit(2)
    s['valid']=['v2']
p.write_text(json.dumps(s,indent=2))
results={k:v in s['valid'] for k,v in s['consumers'].items()}
print(json.dumps({'valid_versions':s['valid'],'consumer_success':results,
                  'lagging':[k for k,v in s['consumers'].items() if v!='v2']}))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Record the baseline and introduce v2

Both versions are valid during the explicit coexistence window.

```bash
python3 lab/rotate.py inspect | tee evidence/baseline.json
python3 lab/rotate.py issue | tee evidence/coexistence.json
python3 lab/rotate.py checkout | tee evidence/checkout-moved.json
```

**Expected result:** Both consumers authenticate; Billing is still listed as lagging after Checkout migrates.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Prevent premature revocation

The revocation command must consult consumer state instead of assuming notification delivery means adoption.

```bash
if python3 lab/rotate.py revoke > evidence/blocked-revocation.json; then exit 1; fi
cat evidence/blocked-revocation.json
```

**Expected result:** Revocation is blocked and identifies Billing.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Move the last consumer and revoke v1

Only after Billing reloads v2 can the old version leave the valid set.

```bash
python3 lab/rotate.py billing | tee evidence/billing-moved.json
python3 lab/rotate.py revoke | tee evidence/revoked.json
python3 - <<'PYCODE'
import json
from pathlib import Path
s=json.loads(Path("lab/registry.json").read_text()); assert "v1" not in s["valid"]; assert all(v=="v2" for v in s["consumers"].values())
print("OLD VERSION REJECTED; BOTH CONSUMERS ON V2")
PYCODE
```

**Expected result:** Only v2 remains valid and both consumers still succeed.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

For a real database, use independently revocable roles and test existing sessions as well as new logins; removing a secret from a store does not terminate sessions. Compare deadline-based forced revocation with waiting for all consumers. Before revocation you can restore a valid prior credential; after compromise issue a fresh one.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a consumer keeps using previous credentials during rotation; maintain service during the transition window and detect and revoke the lagging consumer's credentials. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
