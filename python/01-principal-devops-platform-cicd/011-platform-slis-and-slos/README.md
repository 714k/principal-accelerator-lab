# 011. Platform SLIs and SLOs

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 011
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/011-platform-slis-and-slos/README.md).

## What to do

Design a contract for indicators and objectives for consumers and the platform as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A high-volume healthy route hides failures in a low-volume payment route. You will calculate SLIs from explicit good/eligible event counts and compare aggregate and per-path decisions. Counts are a reproducible telemetry fixture, not a real Prometheus scrape.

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
cd python/01-principal-devops-platform-cicd/011-platform-slis-and-slos
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/events.json`**

```bash
mkdir -p lab
cat > lab/events.json <<'LABFILE'
[
  {
    "service": "checkout",
    "route": "/browse",
    "good": 9990,
    "total": 10000
  },
  {
    "service": "billing",
    "route": "/pay",
    "good": 5,
    "total": 10
  }
]
LABFILE
```

**`lab/slo.py`**

```bash
mkdir -p lab
cat > lab/slo.py <<'LABFILE'
import json
from pathlib import Path
rows=json.loads(Path('lab/events.json').read_text()); target=0.99
out=[]
for r in rows:
    total=r['total']; bad=total-r['good']; allowed=total*(1-target)
    out.append({**r,'sli':r['good']/total if total else None,
                'budget_used':bad/allowed if allowed else None,
                'decision':'no-data' if not total else ('pass' if bad<=allowed else 'breach')})
total=sum(r['total'] for r in rows); good=sum(r['good'] for r in rows)
print(json.dumps({'target':target,'aggregate_sli':good/total if total else None,'paths':out},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Establish a healthy per-path baseline

Keep total volume unchanged while replacing payment failures with good events.

```bash
cp lab/events.json lab/failure.json
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/events.json"); x=json.loads(p.read_text()); x[1]["good"]=10; p.write_text(json.dumps(x))
PYCODE
python3 lab/slo.py | tee evidence/baseline.json
```

**Expected result:** Both paths pass the 99% target. The model window is the complete supplied count set.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Restore the hidden critical-route failure

Use the same event denominator so the comparison isolates the degraded payment route.

```bash
cp lab/failure.json lab/events.json
python3 lab/slo.py | tee evidence/hidden-failure.json
```

**Expected result:** Aggregate availability remains above 99%, but /pay is 50% and consumes 50 times its allowed bad events.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Verify the no-traffic case

An empty denominator must produce no-data rather than a misleading perfect score.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/events.json"); x=json.loads(p.read_text()); x[1].update(good=0,total=0); p.write_text(json.dumps(x))
PYCODE
python3 lab/slo.py | tee evidence/no-data.json
```

**Expected result:** Billing reports sli null and decision no-data; it does not silently pass.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Write the event definition and window in lab/sli-contract.md: good = successful request below the latency threshold; eligible = user requests excluding declared health probes. Compare aggregate-only and per-journey policy. For live telemetry, implement equivalent Prometheus recording rules and validate the counts against access logs.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which aggregate availability hides a degraded critical path; calculate indicators per path and trigger the policy when the budget is consumed. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
