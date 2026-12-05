# 043. Shared cost management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 043
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/043-shared-cost-management/README.md).

## What to do

Design an attribution model and budgets for shared resources as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout, Billing, and a shared platform pool generate costs. An untagged resource appears while Checkout exceeds its budget. You will calculate a real reconciled ledger from CSV using Decimal arithmetic, keep unattributed costs visible, and compare shared-cost allocation alternatives. Prices are fixed synthetic units, not a cloud quote.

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
cd python/01-principal-devops-platform-cicd/043-shared-cost-management
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/usage.csv`**

```bash
mkdir -p lab
cat > lab/usage.csv <<'LABFILE'
resource,team,quantity,unit_rate
checkout-node,checkout,80,0.50
billing-node,billing,20,0.50
shared-network,shared,10,1.00
unknown-volume,,5,2.00
LABFILE
```

**`lab/cost.py`**

```bash
mkdir -p lab
cat > lab/cost.py <<'LABFILE'
import csv,json,sys
from decimal import Decimal
from pathlib import Path
costs={'checkout':Decimal(0),'billing':Decimal(0),'shared':Decimal(0),'unattributed':Decimal(0)}
for row in csv.DictReader(Path('lab/usage.csv').open()):
    team=row['team'] or 'unattributed'; costs[team]+=Decimal(row['quantity'])*Decimal(row['unit_rate'])
base=dict(costs); shared=costs.pop('shared')
weights={'checkout':Decimal('0.5'),'billing':Decimal('0.5')} if sys.argv[1]=='equal' else {'checkout':Decimal('0.8'),'billing':Decimal('0.2')}
for team,weight in weights.items(): costs[team]+=shared*weight
assert sum(base.values())==sum(costs.values())
print(json.dumps({'total':str(sum(costs.values())),'allocated':{k:str(v) for k,v in costs.items()},
 'budget':{'checkout':'35','billing':'20'},'alerts':[k for k,b in [('checkout',35),('billing',20)] if costs[k]>b],
 'unattributed_alert':costs['unattributed']>0},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Allocate shared costs by usage

The usage policy allocates 80% of shared cost to Checkout and 20% to Billing. Untagged costs remain separate.

```bash
python3 lab/cost.py usage | tee evidence/usage-allocation.json
```

**Expected result:** Total is 70.00 units: Checkout 48, Billing 12, unattributed 10; Checkout exceeds its 35-unit budget.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Compare equal allocation

Use the identical ledger with a different documented shared-cost rule.

```bash
python3 lab/cost.py equal | tee evidence/equal-allocation.json
```

**Expected result:** Checkout becomes 45 and Billing 15, while total and unattributed costs remain unchanged.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Attribute the unknown resource explicitly

Fix the ledger tag rather than silently distributing an unexplained charge.

```bash
cp lab/usage.csv evidence/original-ledger.csv
python3 - <<'PYCODE'
from pathlib import Path
p=Path("lab/usage.csv"); p.write_text(p.read_text().replace("unknown-volume,,","unknown-volume,billing,"))
PYCODE
python3 lab/cost.py usage | tee evidence/attributed.json
```

**Expected result:** Unattributed cost becomes zero; Billing rises to 22 and now also triggers its own budget alert.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare showback with enforcement on discretionary workloads. A calculated alert is not a cloud spending limit; choose the actual job/quota control and verify it preserves critical-service SLOs. Record currency/unit basis, time window, owner, and how idle capacity is allocated before comparing real bills.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a service incurs untagged costs and exceeds its budget; identify unattributed costs and apply agreed alerts and limits. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
