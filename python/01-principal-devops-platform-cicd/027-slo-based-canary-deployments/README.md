# 027. SLO-based canary deployments

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 027
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/027-slo-based-canary-deployments/README.md).

## What to do

Design a progressive release controller with metric analysis and abort conditions as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A canary passes aggregate checks while breaking a low-volume /pay route. You will evaluate per-version/per-route event counts, enforce a minimum sample floor, and write a rollback routing decision. This is a rollout-controller decision model; it does not send weighted network traffic.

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
cd python/01-principal-devops-platform-cicd/027-slo-based-canary-deployments
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/samples.json`**

```bash
mkdir -p lab
cat > lab/samples.json <<'LABFILE'
{
  "stable": {
    "/browse": {
      "good": 1000,
      "total": 1000
    },
    "/pay": {
      "good": 20,
      "total": 20
    }
  },
  "canary": {
    "/browse": {
      "good": 1000,
      "total": 1000
    },
    "/pay": {
      "good": 2,
      "total": 4
    }
  }
}
LABFILE
```

**`lab/analyze.py`**

```bash
mkdir -p lab
cat > lab/analyze.py <<'LABFILE'
import json
from pathlib import Path
samples=json.loads(Path('lab/samples.json').read_text()); minimum=10; target=0.99
results={}
for route,x in samples['canary'].items():
    results[route]='inconclusive' if x['total']<minimum else ('pass' if x['good']/x['total']>=target else 'fail')
failed='fail' in results.values(); complete=all(x=='pass' for x in results.values())
weights={'stable':100,'canary':0} if failed else ({'stable':0,'canary':100} if complete else {'stable':95,'canary':5})
Path('lab/routing.json').write_text(json.dumps(weights))
print(json.dumps({'minimum_samples':minimum,'route_results':results,
 'action':'rollback' if failed else ('promote' if complete else 'hold'),'weights':weights},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Hold when the critical route lacks samples

Four payment requests are below the declared sample floor. Lack of evidence must not become an implicit pass.

```bash
python3 lab/analyze.py | tee evidence/hold.json
```

**Expected result:** /pay is inconclusive and weights remain stable 95%, canary 5%.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Collect enough failing payment samples

Increase both numerator and denominator while preserving the 50% success rate.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/samples.json"); x=json.loads(p.read_text()); x["canary"]["/pay"]={"good":10,"total":20}; p.write_text(json.dumps(x))
PYCODE
python3 lab/analyze.py | tee evidence/abort.json
```

**Expected result:** The controller model writes stable 100%, canary 0% and action rollback.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Repeat with a repaired candidate

Keep the same 20 payment samples but make all outcomes good.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/samples.json"); x=json.loads(p.read_text()); x["canary"]["/pay"]["good"]=20; p.write_text(json.dumps(x))
PYCODE
python3 lab/analyze.py | tee evidence/repaired.json
```

**Expected result:** Every route passes and the model permits promotion.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare aggregate-only with per-route analysis. Implement the same conditions in an Argo Rollouts AnalysisTemplate and verify actual router weights, metric windows, and abort recovery before claiming automated network rollback. Treat 20 samples as a teaching fixture, not sufficient statistical confidence for a production SLO.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which the new version degrades only a low-volume path; detect degradation per path, stop the rollout, and roll back automatically. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
