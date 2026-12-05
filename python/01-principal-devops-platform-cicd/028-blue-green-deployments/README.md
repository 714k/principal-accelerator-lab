# 028. Blue-green deployments

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 028
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/028-blue-green-deployments/README.md).

## What to do

Design a two-environment strategy with traffic switching and state compatibility as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Blue writes the original database schema. Green adds metadata and receives traffic, then fails after a committed write. You will use a real SQLite database and prove that routing back to blue preserves green writes because schema expansion remains backward compatible. Reverting application routing does not undo the database.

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
cd python/01-principal-devops-platform-cicd/028-blue-green-deployments
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/switch.py`**

```bash
mkdir -p lab
cat > lab/switch.py <<'LABFILE'
import json,sqlite3,sys
from pathlib import Path
mode=sys.argv[1]; db=sqlite3.connect('lab/orders.db')
if mode=='seed':
    db.execute('CREATE TABLE orders(id INTEGER PRIMARY KEY, amount INTEGER)')
    db.execute('INSERT INTO orders VALUES (1,100)'); db.commit(); Path('lab/active.txt').write_text('blue')
elif mode=='green':
    db.execute("ALTER TABLE orders ADD COLUMN note TEXT DEFAULT ''")
    db.execute("INSERT INTO orders(id,amount,note) VALUES (2,200,'green-write')"); db.commit()
    Path('lab/active.txt').write_text('green')
    print('GREEN FAILED AFTER COMMIT'); db.close(); sys.exit(2)
elif mode=='rollback':
    Path('lab/active.txt').write_text('blue')
rows=db.execute('SELECT id,amount FROM orders ORDER BY id').fetchall()
print(json.dumps({'active':Path('lab/active.txt').read_text(),'blue_readable_rows':rows}))
db.close()
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Start blue on the original schema

Use a fresh lab/orders.db. If rerunning, move the old database into evidence/ before seeding.

```bash
python3 lab/switch.py seed | tee evidence/blue-baseline.json
```

**Expected result:** Blue reads order 1 with amount 100.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Switch to green and fail after a database commit

The green operation expands the schema and commits order 2 before reporting failure.

```bash
if python3 lab/switch.py green > evidence/green-failure.txt; then exit 1; fi
```

**Expected result:** Green exits 2, but its database write is durable.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Switch back without reversing the database

Blue queries only the columns it understands; the additive note column remains.

```bash
python3 lab/switch.py rollback | tee evidence/rollback.json
python3 - <<'PYCODE'
import sqlite3
db=sqlite3.connect("lab/orders.db"); assert db.execute("select count(*) from orders").fetchone()[0]==2
assert db.execute("select note from orders where id=2").fetchone()[0]=="green-write"
print("GREEN WRITE RETAINED AND BLUE COMPATIBLE")
db.close()
PYCODE
```

**Expected result:** Blue reads both orders; green metadata remains intact and no write is lost.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare additive migration with a destructive rename: changing the SELECT-visible column would break blue. The active.txt routing model does not prove connection draining, session compatibility, or live zero-downtime traffic switching. Keep real blue capacity available until the rollback window ends.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which the new environment fails after receiving traffic and the database has already changed; switch traffic back without data loss and demonstrate compatibility with the previous schema. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
