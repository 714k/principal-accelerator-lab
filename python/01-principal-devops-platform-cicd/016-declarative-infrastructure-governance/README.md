# 016. Declarative infrastructure governance

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 016
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/016-declarative-infrastructure-governance/README.md).

## What to do

Design versioned modules and policies for declarative infrastructure as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout and Billing consume a shared infrastructure module. Checkout has a manual replica change and Billing still uses an unsupported module version. You will compare desired and live JSON resources and gate a reviewed reconciliation plan. Files model provider state; no real cloud resource is changed.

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
cd python/01-principal-devops-platform-cicd/016-declarative-infrastructure-governance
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
  "checkout": {
    "module": "v2",
    "replicas": 2
  },
  "billing": {
    "module": "v2",
    "replicas": 2
  }
}
LABFILE
```

**`lab/live.json`**

```bash
mkdir -p lab
cat > lab/live.json <<'LABFILE'
{
  "checkout": {
    "module": "v2",
    "replicas": 9
  },
  "billing": {
    "module": "v1",
    "replicas": 2
  }
}
LABFILE
```

**`lab/plan.py`**

```bash
mkdir -p lab
cat > lab/plan.py <<'LABFILE'
import json,sys
from pathlib import Path
wanted=json.loads(Path('lab/desired.json').read_text()); actual=json.loads(Path('lab/live.json').read_text())
changes=[{'service':name,'before':actual.get(name),'after':value} for name,value in wanted.items() if actual.get(name)!=value]
plan={'changes':changes,'destroy':sorted(set(actual)-set(wanted))}
if sys.argv[1]=='apply':
    assert not plan['destroy'], 'unexpected resource removal requires separate review'
    actual.update(wanted); Path('lab/live.json').write_text(json.dumps(actual,indent=2))
print(json.dumps(plan,indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Create the reconciliation plan

The plan separates concrete before/after changes from resources that would disappear.

```bash
python3 lab/plan.py plan | tee evidence/drift-plan.json
```

**Expected result:** Checkout replica drift and Billing module-version drift are both listed; destroy is empty.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Review and apply only the declared changes

Keep a live snapshot for rollback; applying the plan changes the local model.

```bash
cp lab/live.json evidence/before.json
python3 lab/plan.py apply | tee evidence/applied.json
python3 lab/plan.py plan | tee evidence/after.json
```

**Expected result:** The post-apply plan has no changes or destroys.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Test a compatible module rollback

Roll back the desired module version while preserving the approved replica count.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/desired.json"); x=json.loads(p.read_text()); x["checkout"]["module"]="v1"; p.write_text(json.dumps(x))
PYCODE
python3 lab/plan.py plan | tee evidence/rollback-plan.json
python3 lab/plan.py apply > evidence/rollback-applied.json
```

**Expected result:** Only Checkout changes module version; Billing stays on v2.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare this model with OpenTofu plan JSON before implementing a real provider integration. Record supported module versions, lock provider dependencies, and add policy cases for unsupported versions and expiring exceptions. Applying JSON does not demonstrate provider idempotency, real resource identity, or zero downtime.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a manual change and an outdated version introduce drift; detect both deviations and reconcile through a reviewed change. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
