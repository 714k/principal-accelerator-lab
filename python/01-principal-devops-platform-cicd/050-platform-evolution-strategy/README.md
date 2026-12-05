# 050. Platform evolution strategy

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 050
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/050-platform-evolution-strategy/README.md).

## What to do

Design a roadmap for migration, adoption, and retirement with product metrics as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout pilots platform v2 while Billing stays on v1. Running both generations incurs a fixed coexistence cost, so a migration can be technically safe yet exceed budget. You will calculate adoption and cost, gate expansion, and return the pilot to its previous compatible generation using an explicit rollback flag.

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
cd python/01-principal-devops-platform-cicd/050-platform-evolution-strategy
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/roadmap.json`**

```bash
mkdir -p lab
cat > lab/roadmap.json <<'LABFILE'
{
  "consumers": {
    "checkout": {
      "version": "v1",
      "compatible_with_v1": true
    },
    "billing": {
      "version": "v1",
      "compatible_with_v1": true
    }
  },
  "generation_cost": {
    "v1": 60,
    "v2": 50
  },
  "dual_operation_overhead": 15,
  "budget": 100
}
LABFILE
```

**`lab/evolve.py`**

```bash
mkdir -p lab
cat > lab/evolve.py <<'LABFILE'
import json,sys
from pathlib import Path
p=Path('lab/roadmap.json'); x=json.loads(p.read_text()); mode=sys.argv[1]
if mode=='pilot': x['consumers']['checkout']['version']='v2'
if mode=='rollback':
    assert x['consumers']['checkout']['compatible_with_v1'], 'rollback contract incompatible'
    x['consumers']['checkout']['version']='v1'
versions={c['version'] for c in x['consumers'].values()}
cost=sum(x['generation_cost'][v] for v in versions)+(x['dual_operation_overhead'] if len(versions)>1 else 0)
adopted=sum(c['version']=='v2' for c in x['consumers'].values())/len(x['consumers'])
p.write_text(json.dumps(x,indent=2))
print(json.dumps({'mode':mode,'active_generations':sorted(versions),'adoption_v2':adopted,
                  'cost_units':cost,'budget':x['budget'],'expand_allowed':cost<=x['budget']},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Calculate the current operating baseline

The initial generation costs 60 synthetic units and no coexistence overhead applies.

```bash
python3 lab/evolve.py inspect | tee evidence/baseline.json
```

**Expected result:** Adoption is zero, active generation is v1, and modeled cost is 60.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Migrate the representative consumer

The pilot changes Checkout only; Billing remains on its supported v1 contract.

```bash
python3 lab/evolve.py pilot | tee evidence/pilot.json
```

**Expected result:** Adoption becomes 50%, but coexistence costs 125 against a 100-unit budget; expand_allowed is false.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Roll back the pilot and capture the roadmap decision

The compatibility flag is a model input; verify real contracts before setting it true in a real migration.

```bash
python3 lab/evolve.py rollback | tee evidence/rollback.json
python3 -m json.tool lab/roadmap.json | tee evidence/final-inventory.json
```

**Expected result:** Both consumers return to v1, adoption returns to zero, and cost returns to 60.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Create lab/decision.md comparing funded coexistence, lower-overhead compatibility adapters, and a shorter migration window. Include owners, milestones, observed onboarding effort, retirement gate, and rollback deadline. The model flags a budget trade-off but does not demonstrate migrated service functionality; retain real contract and workload evidence for acceptance.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which two platform generations must coexist with limited budgets; migrate a representative service, measure adoption, and demonstrate rollback. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
