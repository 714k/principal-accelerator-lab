# 005. Multi-region architecture

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 005
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/005-multi-region-architecture/README.md).

## What to do

Design an active topology and failover strategy with explicit consistency guarantees as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

You operate a single-writer system in regions east and west. Two consumers submit unique order IDs. Acknowledged writes can be ahead of asynchronous replication, so promotion must fence the former writer and calculate lost acknowledged IDs. You will use JSON files as regional stores and an executable failover model; the timestamps and seconds are model inputs, not measured cloud recovery times.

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
cd python/01-principal-devops-platform-cicd/005-multi-region-architecture
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/scenario.json`**

```bash
mkdir -p lab
cat > lab/scenario.json <<'LABFILE'
{
  "east": [
    1,
    2,
    3,
    4,
    5
  ],
  "west": [
    1,
    2,
    3
  ],
  "acknowledged": [
    1,
    2,
    3,
    4,
    5
  ],
  "failure_at_s": 100,
  "promote_at_s": 112,
  "east_fenced": false,
  "rpo_budget_writes": 2
}
LABFILE
```

**`lab/failover.py`**

```bash
mkdir -p lab
cat > lab/failover.py <<'LABFILE'
import json,sys
from pathlib import Path
s=json.loads(Path(sys.argv[1]).read_text())
missing=sorted(set(s['acknowledged'])-set(s['west']))
report={'rto_model_s':s['promote_at_s']-s['failure_at_s'],
        'lost_acknowledged_ids':missing,'rpo_within_budget':len(missing)<=s['rpo_budget_writes'],
        'promote_allowed':s['east_fenced'],'reason':'fenced' if s['east_fenced'] else 'split-brain risk'}
if s['east_fenced']:
    Path('lab/active-west.json').write_text(json.dumps(s['west']))
print(json.dumps(report,indent=2))
sys.exit(0 if s['east_fenced'] and report['rpo_within_budget'] else 2)
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Compute the healthy baseline

Make replication caught up and keep the old writer fenced for this dry-run promotion.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
s=json.loads(Path("lab/scenario.json").read_text()); s["west"]=s["east"][:]; s["east_fenced"]=True
Path("lab/baseline.json").write_text(json.dumps(s))
PYCODE
python3 lab/failover.py lab/baseline.json | tee evidence/baseline.json
```

**Expected result:** The computed missing-ID list is empty and promotion is allowed.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Reproduce isolation with writes in flight

The supplied failure fixture leaves IDs 4 and 5 acknowledged only in east; the old writer is not fenced.

```bash
if python3 lab/failover.py lab/scenario.json > evidence/blocked.json; then exit 1; fi
cat evidence/blocked.json
```

**Expected result:** Promotion is blocked for split-brain risk. The report identifies exactly IDs 4 and 5 as at risk.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Fence before promotion and retain evidence for reconciliation

Change only fencing state, retaining the same replication lag. Never merge divergent writes by concatenating stores.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
s=json.loads(Path("lab/scenario.json").read_text()); s["east_fenced"]=True
Path("lab/fenced.json").write_text(json.dumps(s))
PYCODE
python3 lab/failover.py lab/fenced.json | tee evidence/recovery.json
cp lab/active-west.json evidence/promoted-store.json
python3 lab/failover.py lab/baseline.json | tee evidence/failback-dry-run.json
```

**Expected result:** The model permits promotion with RTO 12 seconds and two missing acknowledged writes. The data-loss budget is met only because it explicitly permits two; it is not zero-loss recovery.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Change rpo_budget_writes to 0 and verify the gate blocks promotion even after fencing. For a live test, replace the regional files with PostgreSQL primary/standby instances, collect pg_last_wal_replay_lsn and acknowledged IDs, and measure actual fencing/routing timestamps. A model run cannot establish a real regional SLO.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a region becomes isolated with writes in flight; fail over, measure RTO and RPO, and reconcile without exceeding the agreed data loss budget. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
