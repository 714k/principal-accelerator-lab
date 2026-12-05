# 008. Capacity and saturation management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 008
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/008-capacity-and-saturation-management/README.md).

## What to do

Design a shared capacity model, reservations, and per-service limits as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Two services share a dependency with a capacity of 100 operations per modeled second. Checkout is critical and Billing work can wait. You will calculate allocations under a correlated spike, using a fixed service-time model so all arithmetic is inspectable. This is a capacity model, not a load generator.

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
cd python/01-principal-devops-platform-cicd/008-capacity-and-saturation-management
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/traffic.json`**

```bash
mkdir -p lab
cat > lab/traffic.json <<'LABFILE'
{
  "capacity": 100,
  "normal": {
    "checkout": 40,
    "billing": 30
  },
  "spike": {
    "checkout": 70,
    "billing": 90
  },
  "critical_slo": 0.99
}
LABFILE
```

**`lab/allocate.py`**

```bash
mkdir -p lab
cat > lab/allocate.py <<'LABFILE'
import json,sys
from pathlib import Path
x=json.loads(Path('lab/traffic.json').read_text()); mode=sys.argv[1]
demand=x['normal'] if mode=='baseline' else x['spike']
capacity=x['capacity']
if mode=='priority':
    served={'checkout':min(demand['checkout'],capacity)}
    served['billing']=min(demand['billing'],capacity-served['checkout'])
else:
    ratio=min(1,capacity/sum(demand.values()))
    served={k:v*ratio for k,v in demand.items()}
report={'demand':demand,'served':served,'rejected':{k:demand[k]-served[k] for k in demand},
        'saturation':sum(demand.values())/capacity,
        'critical_success_ratio':served['checkout']/demand['checkout']}
report['critical_slo_met']=report['critical_success_ratio']>=x['critical_slo']
print(json.dumps(report,indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Calculate normal demand

Both services fit inside the shared limit; this is the reference allocation.

```bash
python3 lab/allocate.py baseline | tee evidence/baseline.json
```

**Expected result:** Demand totals 70; all work is served and critical success is 1.0.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Apply the correlated spike without isolation

Proportional allocation represents competition without a critical reservation.

```bash
python3 lab/allocate.py spike | tee evidence/spike.json
```

**Expected result:** Demand totals 160 against 100 capacity. Checkout success falls to 0.625, below 0.99.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Reserve capacity for the critical service

The priority allocator serves Checkout first and spends only remaining capacity on Billing.

```bash
python3 lab/allocate.py priority | tee evidence/priority.json
python3 lab/allocate.py baseline | tee evidence/recovery.json
```

**Expected result:** Checkout serves all 70 operations; Billing serves 30 and rejects/defers 60. Normal demand restores both services.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Add lab/assumptions.md documenting why a unit of work has equal cost in this model. Try a Checkout demand above 100: priority cannot manufacture capacity. For production, measure the saturation knee and early-warning lead time with k6; classify rejected Billing operations as retriable, queued, or permanently rejected before implementing load shedding.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a correlated traffic spike exhausts a shared dependency; detect saturation before an SLO breach and contain load using priorities. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
