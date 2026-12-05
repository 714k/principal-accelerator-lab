# 037. Autoscaling and stability

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 037
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/037-autoscaling-and-stability/README.md).

## What to do

Design scaling rules with signals, limits, and protection against oscillation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A queue grows because the downstream can process only 20 jobs per tick. Scaling workers based only on queue depth can multiply attempted work without increasing completions. You will execute a discrete-time queue model and compare unbounded versus capacity-aware worker limits for two queues.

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
cd python/01-principal-devops-platform-cicd/037-autoscaling-and-stability
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/scale.py`**

```bash
mkdir -p lab
cat > lab/scale.py <<'LABFILE'
import json,sys
mode=sys.argv[1]; queues={'checkout':40,'billing':40}; history=[]
for tick in range(12):
    arrivals=20 if tick<3 else 0
    for team in queues: queues[team]+=arrivals
    workers=min(20,max(1,(sum(queues.values())+9)//10))
    if mode=='bounded': workers=min(workers,2)
    attempts=min(sum(queues.values()),workers*10); completed=min(attempts,20)
    remaining=completed
    for team in queues:
        quota=min(10,queues[team],remaining); queues[team]-=quota; remaining-=quota
    if remaining:
        for team in queues:
            take=min(queues[team],remaining); queues[team]-=take; remaining-=take
    history.append({'tick':tick,'workers':workers,'attempts':attempts,'completed':completed,
                    'rejected_attempts':max(0,attempts-completed),'queue':dict(queues)})
print(json.dumps({'mode':mode,'history':history,'remaining':sum(queues.values())},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Run queue-only scaling

The model uses ten attempted jobs per worker per tick and a hard downstream completion cap of twenty.

```bash
python3 lab/scale.py unbounded | tee evidence/unbounded.json
```

**Expected result:** Worker growth produces attempts beyond downstream capacity; rejected_attempts rises.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Cap concurrency using the downstream model

The bounded mode limits workers while preserving the same arrival trace and fair per-queue allocation.

```bash
python3 lab/scale.py bounded | tee evidence/bounded.json
```

**Expected result:** Both queues drain after arrivals stop. The cap eliminates excess attempts in this model but does not increase downstream throughput.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Quantify the trade-off

Compare totals from the actual event histories rather than a chosen screenshot.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
for name in ["unbounded","bounded"]:
 x=json.loads(Path("evidence/"+name+".json").read_text())
 print(name,"rejected attempts",sum(r["rejected_attempts"] for r in x["history"]),"remaining",x["remaining"])
 assert x["remaining"]==0
PYCODE
```

**Expected result:** Both runs end with zero queued work; the bounded run has fewer excess attempts.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Change the bounded cap to one worker and rerun: lower concurrency now reduces completion capacity and can miss the drain objective. Compare this analytical limit with KEDA maxReplicaCount plus per-worker concurrency and HPA stabilization. A queue drains only when arrivals fall below effective completion capacity; autoscaling cannot overcome a permanently saturated dependency.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a queue grows while a downstream dependency is saturated; avoid amplifying saturation and drain the queue within the stated objective. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
