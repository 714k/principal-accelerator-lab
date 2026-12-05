# 006. Disaster recovery

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 006
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/006-disaster-recovery/README.md).

## What to do

Design a recovery plan covering dependencies, restoration, and startup order as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Primary deployment credentials are unavailable during a disaster. You need a backup that recovery operators can read without the primary environment. The local drill uses a real SQLite database, its consistent backup API, a checksum manifest, and a separate recovery directory. A different directory models independent access; it is not a security boundary by itself.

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
cd python/01-principal-devops-platform-cicd/006-disaster-recovery
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/drill.py`**

```bash
mkdir -p lab
cat > lab/drill.py <<'LABFILE'
import hashlib,json,sqlite3,sys,time
from pathlib import Path
mode=sys.argv[1]
backup=Path('lab/backup'); backup.mkdir(exist_ok=True)
if mode=='seed':
    db=sqlite3.connect('lab/primary.db')
    db.execute('CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY, team TEXT)')
    db.executemany('INSERT OR IGNORE INTO orders VALUES (?,?)',[(1,'checkout'),(2,'billing')]); db.commit()
    dest=sqlite3.connect(backup/'orders.db'); db.backup(dest); dest.close(); db.close()
    digest=hashlib.sha256((backup/'orders.db').read_bytes()).hexdigest()
    (backup/'manifest.json').write_text(json.dumps({'sha256':digest,'latest_order':2}))
    print('BACKUP CREATED: two orders')
elif mode=='restore':
    start=time.perf_counter()
    manifest=json.loads((backup/'manifest.json').read_text())
    raw=(backup/'orders.db').read_bytes()
    assert hashlib.sha256(raw).hexdigest()==manifest['sha256'], 'backup corruption'
    Path('lab/recovery').mkdir(exist_ok=True)
    (Path('lab/recovery')/'orders.db').write_bytes(raw)
    db=sqlite3.connect('lab/recovery/orders.db')
    rows=db.execute('SELECT id,team FROM orders ORDER BY id').fetchall(); db.close()
    assert rows==[(1,'checkout'),(2,'billing')]
    print(json.dumps({'rows':rows,'latest_order':max(x[0] for x in rows),
                      'restore_ms':round((time.perf_counter()-start)*1000,3)}))
else:
    raise SystemExit('use seed or restore')
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Create a consistent backup

The SQLite backup API copies committed data into an independent database file. A raw copy of an actively written database is not the same procedure.

```bash
python3 lab/drill.py seed | tee evidence/backup.txt
python3 -m json.tool lab/backup/manifest.json
```

**Expected result:** The backup contains one Checkout and one Billing order and a SHA-256 manifest.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Remove access to the primary path

Rename the primary database so the recovery procedure cannot accidentally read it. The drill reads backup inputs only.

```bash
mv lab/primary.db lab/primary-unavailable.db
python3 lab/drill.py restore | tee evidence/restore.json
```

**Expected result:** Both orders are recovered from the backup; restore_ms measures this local file/database operation only.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Verify recovery and rehearse return

Reopen both stores to compare business records before choosing which becomes authoritative.

```bash
python3 - <<'PYCODE'
import sqlite3
a=sqlite3.connect("lab/primary-unavailable.db"); b=sqlite3.connect("lab/recovery/orders.db")
assert a.execute("select * from orders order by id").fetchall()==b.execute("select * from orders order by id").fetchall()
print("INTEGRITY MATCH: both services recovered")
a.close(); b.close()
PYCODE
cp lab/recovery/orders.db lab/restored-primary.db
```

**Expected result:** The integrity comparison succeeds; restored-primary.db is a candidate for controlled return, while the original and backup remain available.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Write lab/recovery-order.md with identity → storage → database → Checkout/Billing → routing, and name the operator for each step. Prove recovery-reader access using independent credentials in a deployment drill. The directory model does not demonstrate primary credential revocation, DNS failover, or live zero-downtime return.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which the primary control plane and its credentials become unavailable; restore in an isolated environment and measure RTO, RPO, and data integrity. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
