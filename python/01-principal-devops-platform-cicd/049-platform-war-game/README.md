# 049. Platform war game

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 049
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/049-platform-war-game/README.md).

## What to do

Design a coordinated exercise involving regional loss and dependency degradation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A region and the primary communication channel fail together while another dependency degrades. You will evaluate an inject schedule, independent backup-channel activation, fencing, and acknowledged-write recovery. The local model refuses a recovery claim if communications or write authority remain unsafe.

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
cd python/01-principal-devops-platform-cicd/049-platform-war-game
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/game.json`**

```bash
mkdir -p lab
cat > lab/game.json <<'LABFILE'
{
  "region_lost_at": 100,
  "primary_channel_lost_at": 100,
  "backup_channel_active_at": 115,
  "writer_fenced_at": 120,
  "traffic_recovered_at": 140,
  "abort_after_s": 60,
  "acknowledged": [
    1,
    2,
    3,
    4
  ],
  "surviving": [
    1,
    2,
    3
  ],
  "rpo_budget_writes": 1
}
LABFILE
```

**`lab/game.py`**

```bash
mkdir -p lab
cat > lab/game.py <<'LABFILE'
import json,sys
from pathlib import Path
x=json.loads(Path('lab/game.json').read_text()); unsafe=sys.argv[1]=='unsafe'
channel=None if unsafe else x['backup_channel_active_at']; fenced=None if unsafe else x['writer_fenced_at']
rto=x['traffic_recovered_at']-x['region_lost_at']; lost=sorted(set(x['acknowledged'])-set(x['surviving']))
checks={'backup_channel_before_recovery':channel is not None and channel<x['traffic_recovered_at'],
        'writer_fenced_before_recovery':fenced is not None and fenced<x['traffic_recovered_at'],
        'within_abort_limit':rto<=x['abort_after_s'],'rpo_met':len(lost)<=x['rpo_budget_writes']}
print(json.dumps({'rto_model_s':rto,'lost_ids':lost,'checks':checks,'safe_recovery':all(checks.values())},indent=2))
sys.exit(0 if all(checks.values()) else 2)
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Review the inject schedule and abort limits

The timeline deliberately loses both region and primary communications at time 100. A backup channel is independent input, not presumed available.

```bash
python3 -m json.tool lab/game.json | tee evidence/inject-schedule.json
python3 lab/game.py planned | tee evidence/planned.json
```

**Expected result:** The planned model recovers in 40 s, loses acknowledged ID 4, and meets the declared one-write loss budget.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Remove communications and fencing from the recovery plan

The unsafe mode ignores those actions to show why returning traffic alone is insufficient.

```bash
if python3 lab/game.py unsafe > evidence/unsafe.json; then exit 1; fi
cat evidence/unsafe.json
```

**Expected result:** safe_recovery is false even though the same traffic-recovered timestamp is present.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Trigger the stop condition and restore the safe plan

Make modeled recovery exceed the hard experiment limit, then restore the original schedule.

```bash
cp lab/game.json lab/original-game.json
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/game.json"); x=json.loads(p.read_text()); x["traffic_recovered_at"]=170; p.write_text(json.dumps(x))
PYCODE
if python3 lab/game.py planned > evidence/abort.json; then exit 1; fi
cp lab/original-game.json lab/game.json
python3 lab/game.py planned | tee evidence/safe-plan.json
```

**Expected result:** The delayed plan fails within_abort_limit; the restored plan passes all four checks.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Run a tabletop before any live fault injection. Record backup-channel messages, incident command handover, dependency load shedding, and integrity checks in evidence/timeline.csv. Compare automated failover with a human-authorized transition. Synthetic timestamps do not establish regional RTO/RPO or actual communication resilience.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a region and the primary communication channel fail simultaneously; execute the contingency plan, measure recovery, and record decisions and gaps. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
