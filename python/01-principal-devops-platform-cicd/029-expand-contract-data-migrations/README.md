# 029. Expand-contract data migrations

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 029
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/029-expand-contract-data-migrations/README.md).

## What to do

Design a schema migration protocol with coexisting versions as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout and Billing must keep reading an old name column while a new display_name column is backfilled. You will perform actual SQLite schema expansion, interruption/resumption by idempotent chunks, and integrity checks. Trigger-based synchronization protects writes made through the old representation during backfill.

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
cd python/01-principal-devops-platform-cicd/029-expand-contract-data-migrations
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/migrate.py`**

```bash
mkdir -p lab
cat > lab/migrate.py <<'LABFILE'
import json,sqlite3,sys
mode=sys.argv[1]; db=sqlite3.connect('lab/users.db')
if mode=='seed':
    db.execute('CREATE TABLE users(id INTEGER PRIMARY KEY,name TEXT)')
    db.executemany('INSERT INTO users VALUES (?,?)',[(i,'user-'+str(i)) for i in range(1,7)]); db.commit()
elif mode=='expand':
    db.execute('ALTER TABLE users ADD COLUMN display_name TEXT')
    db.execute('CREATE TRIGGER sync_insert AFTER INSERT ON users BEGIN UPDATE users SET display_name=NEW.name WHERE id=NEW.id; END')
    db.execute('CREATE TRIGGER sync_update AFTER UPDATE OF name ON users BEGIN UPDATE users SET display_name=NEW.name WHERE id=NEW.id; END'); db.commit()
elif mode=='chunk':
    ids=[r[0] for r in db.execute('SELECT id FROM users WHERE display_name IS NULL ORDER BY id LIMIT 2')]
    db.executemany('UPDATE users SET display_name=name WHERE id=?',[(i,) for i in ids]); db.commit()
    print(json.dumps({'processed_ids':ids}))
elif mode=='old-write':
    db.execute("UPDATE users SET name='changed-by-old-client' WHERE id=1"); db.commit()
elif mode=='verify':
    rows=db.execute('SELECT id,name,display_name FROM users ORDER BY id').fetchall()
    missing=sum(r[2] is None for r in rows); mismatches=sum(r[1]!=r[2] for r in rows)
    print(json.dumps({'rows':rows,'missing':missing,'mismatches':mismatches},indent=2))
    db.close(); sys.exit(0 if not missing and not mismatches else 2)
db.close()
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Expand without removing old columns

The old column remains usable throughout the migration.

```bash
python3 lab/migrate.py seed
python3 lab/migrate.py expand
python3 lab/migrate.py chunk | tee evidence/first-chunk.json
```

**Expected result:** Only IDs 1 and 2 are backfilled; other rows remain pending.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Interrupt and write through the old contract

Stopping between separate chunk invocations models a crashed backfill process. Existing client writes must still synchronize.

```bash
python3 lab/migrate.py old-write
if python3 lab/migrate.py verify > evidence/interrupted.json; then exit 1; fi
```

**Expected result:** Four rows are still missing display_name; the changed row has synchronized old/new values.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Resume idempotently and check integrity

Each chunk selects only unprocessed rows, so a final repeat does not duplicate work.

```bash
python3 lab/migrate.py chunk | tee evidence/chunk-2.json
python3 lab/migrate.py chunk | tee evidence/chunk-3.json
python3 lab/migrate.py chunk | tee evidence/no-op.json
python3 lab/migrate.py verify | tee evidence/complete.json
```

**Expected result:** IDs 3–6 are processed once; the repeated chunk returns an empty list. Missing and mismatches are zero.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Rollback before contraction means switching readers back to name; keep the synchronized column and triggers. Do not drop name while old clients exist. SQLite proves the algorithm on local data; compare PostgreSQL locking/backfill strategies and measure lock waits and live traffic before claiming online migration under production load.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which old and new instances coexist during an interrupted migration; resume or roll back without downtime and verify integrity before retiring the old schema. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
