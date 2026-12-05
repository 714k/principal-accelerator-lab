# 044. Storage optimization

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 044
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/044-storage-optimization/README.md).

## What to do

Design a policy for storage classes, retention, and lifecycle based on criticality as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout needs low-latency objects while Billing archives can use a cheaper tier. A lifecycle rule accidentally moves both datasets to cold storage. You will copy real files between local tiers, verify hashes, inject modeled cold-read delay, and restore the critical object. Storage durability and provider retrieval billing are outside this local model.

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
cd python/01-principal-devops-platform-cicd/044-storage-optimization
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/hot/checkout.txt`**

```bash
mkdir -p lab/hot
cat > lab/hot/checkout.txt <<'LABFILE'
critical-order-data
LABFILE
```

**`lab/hot/billing.txt`**

```bash
mkdir -p lab/hot
cat > lab/hot/billing.txt <<'LABFILE'
archived-invoice-data
LABFILE
```

**`lab/tier.py`**

```bash
mkdir -p lab
cat > lab/tier.py <<'LABFILE'
import hashlib,json,shutil,sys,time
from pathlib import Path
mode=sys.argv[1]; mapping=Path('lab/mapping.json')
s=json.loads(mapping.read_text()) if mapping.exists() else {'checkout':'hot','billing':'hot'}
if mode in ['cold','recover']:
    targets=['checkout','billing'] if mode=='cold' else ['checkout']
    tier='cold' if mode=='cold' else 'hot'
    for service in targets:
        source=Path('lab')/s[service]/(service+'.txt'); dest=Path('lab')/tier/(service+'.txt')
        dest.parent.mkdir(exist_ok=True)
        if source!=dest: shutil.copyfile(source,dest)
        assert hashlib.sha256(source.read_bytes()).digest()==hashlib.sha256(dest.read_bytes()).digest()
        s[service]=tier
    mapping.write_text(json.dumps(s))
results={}
for service,tier in s.items():
    start=time.perf_counter()
    if tier=='cold': time.sleep(0.03)
    data=(Path('lab')/tier/(service+'.txt')).read_bytes()
    elapsed=(time.perf_counter()-start)*1000
    results[service]={'tier':tier,'read_ms':round(elapsed,3),'sha256':hashlib.sha256(data).hexdigest(),
                      'synthetic_storage_units':1 if tier=='cold' else 3}
print(json.dumps(results,indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Measure local hot-tier access

Both files start hot and the script hashes their actual contents.

```bash
python3 lab/tier.py baseline | tee evidence/hot.json
```

**Expected result:** No artificial delay is injected; both objects are mapped to hot.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Apply the mistaken low-cost rule

The cold mode copies and verifies both objects before switching their mappings. Source copies are retained.

```bash
python3 lab/tier.py cold | tee evidence/cold.json
```

**Expected result:** Both reads include about 30 ms injected delay; synthetic storage units fall from three to one per object.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Rehydrate only the critical dataset

The recover mode copies Checkout back to hot and verifies bytes before changing its mapping.

```bash
python3 lab/tier.py recover | tee evidence/recovered.json
python3 - <<'PYCODE'
import json
from pathlib import Path
a=json.loads(Path("evidence/hot.json").read_text()); b=json.loads(Path("evidence/recovered.json").read_text())
assert all(a[k]["sha256"]==b[k]["sha256"] for k in a)
assert b["checkout"]["tier"]=="hot" and b["billing"]["tier"]=="cold"
print("INTEGRITY PRESERVED; CRITICAL DATA HOT")
PYCODE
```

**Expected result:** Checkout loses the artificial delay, Billing remains cold, and both content hashes match the baseline.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare copy-verify-switch with in-place tier mutation and include retrieval/egress cost in a provider model. Never delete the source before verification and the rollback window. Local file copies do not prove object-store retention, immutability, or real cold-tier restore time.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a low-cost policy increases latency for critical data; measure latency and cost and reverse the classification without losing data. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
