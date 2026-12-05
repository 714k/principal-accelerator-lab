# 014. User-focused alerting

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 014
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/014-user-focused-alerting/README.md).

## What to do

Design an alerting policy based on symptoms, measurement windows, and owners as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A short incident fans out into hundreds of alerts for two services. You will group duplicate notifications and require matching short/long burn-rate windows before paging a local owner. Input windows are deterministic fixtures; no real notification is sent.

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
cd python/01-principal-devops-platform-cicd/014-user-focused-alerting
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/alerts.json`**

```bash
mkdir -p lab
cat > lab/alerts.json <<'LABFILE'
{
  "owners": {
    "checkout": "team-a",
    "billing": "team-b"
  },
  "brief": {
    "short_burn": 20,
    "long_burn": 1
  },
  "sustained": {
    "short_burn": 20,
    "long_burn": 16
  },
  "copies_per_service": 100,
  "threshold": 14.4
}
LABFILE
```

**`lab/route.py`**

```bash
mkdir -p lab
cat > lab/route.py <<'LABFILE'
import json,sys
from pathlib import Path
s=json.loads(Path('lab/alerts.json').read_text()); window=s[sys.argv[1]]
raw=[{'service':service,'alertname':'FastBudgetBurn'} for service in s['owners'] for _ in range(s['copies_per_service'])]
firing=window['short_burn']>=s['threshold'] and window['long_burn']>=s['threshold']
groups={}
if firing:
    for alert in raw:
        key=(alert['service'],alert['alertname'])
        groups[key]={'receiver':s['owners'][alert['service']],**alert}
print(json.dumps({'raw_alerts':len(raw),'windows':window,'firing':firing,
                  'notifications':list(groups.values())},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Evaluate a brief spike

The short window burns fast, but the long window does not confirm sustained impact.

```bash
python3 lab/route.py brief | tee evidence/brief.json
```

**Expected result:** There are 200 raw alerts but no page notification.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Evaluate sustained user impact

Both windows exceed the threshold; grouping uses service and alert name, keeping owner boundaries intact.

```bash
python3 lab/route.py sustained | tee evidence/sustained.json
```

**Expected result:** Exactly two grouped notifications are produced: Checkout→team-a and Billing→team-b.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Model recovery and inspect route ownership

Return the windows below threshold and verify no receiver remains active.

```bash
python3 lab/route.py brief | tee evidence/recovery.json
python3 - <<'PYCODE'
import json
from pathlib import Path
x=json.loads(Path("evidence/sustained.json").read_text())
assert {n["receiver"] for n in x["notifications"]}=={"team-a","team-b"}
assert len(x["notifications"])==2
print("ROUTING AND GROUPING MATCH")
PYCODE
```

**Expected result:** Recovery has no firing notifications and the sustained incident preserves both service owners.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare this decision model with the [SRE multi-window guidance](https://sre.google/workbook/alerting-on-slos/). Implement real Alertmanager group_by, group_wait, and receivers only after writing rule fixtures for missing data, recovery, and silence expiry. Two synthetic windows do not verify timer behavior or webhook delivery.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a brief degradation generates hundreds of redundant alerts; group alerts, detect sustained budget consumption, and verify routing to the correct team. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
