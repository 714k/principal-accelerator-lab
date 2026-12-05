# 045. Backups and verifiable restoration

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 045
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/045-backups-and-verifiable-restoration/README.md).

## What to do

Design a policy for immutable backups and periodic restoration exercises as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

The latest backup is corrupt and normal primary access is unavailable. You will create two consistent SQLite backups with manifests, corrupt only the newer copy, select the newest verified recovery point, and measure actual recovered IDs. A local directory represents recovery storage; it does not establish immutable backup protection.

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
cd python/01-principal-devops-platform-cicd/045-backups-and-verifiable-restoration
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/backup.py`**

```bash
mkdir -p lab
cat > lab/backup.py <<'LABFILE'
import hashlib,json,sqlite3,sys,time
from pathlib import Path
mode=sys.argv[1]; root=Path('lab/backups'); root.mkdir(exist_ok=True)
if mode=='seed':
    db=sqlite3.connect('lab/primary.db'); db.execute('CREATE TABLE orders(id INTEGER PRIMARY KEY,team TEXT)')
    for version,rows in [('001',[(1,'checkout'),(2,'billing')]),('002',[(3,'checkout')])]:
        db.executemany('INSERT INTO orders VALUES (?,?)',rows); db.commit()
        p=root/(version+'.db'); dest=sqlite3.connect(p); db.backup(dest); dest.close()
        (root/(version+'.json')).write_text(json.dumps({'sha256':hashlib.sha256(p.read_bytes()).hexdigest()}))
    db.close(); print('TWO BACKUPS CREATED')
else:
    start=time.perf_counter(); rejected=[]
    for p in sorted(root.glob('*.db'),reverse=True):
        manifest=json.loads(p.with_suffix('.json').read_text())
        if hashlib.sha256(p.read_bytes()).hexdigest()!=manifest['sha256']:
            rejected.append(p.name); continue
        Path('lab/restored.db').write_bytes(p.read_bytes())
        db=sqlite3.connect('lab/restored.db'); rows=db.execute('SELECT id,team FROM orders ORDER BY id').fetchall(); db.close()
        lost=sorted({1,2,3}-{r[0] for r in rows})
        print(json.dumps({'selected':p.name,'rejected':rejected,'rows':rows,'lost_acknowledged_ids':lost,
                          'restore_ms':round((time.perf_counter()-start)*1000,3),'rpo_one_write_met':len(lost)<=1},indent=2)); break
    else: raise SystemExit('NO VERIFIED BACKUP AVAILABLE')
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Create two consistent recovery points

Each backup uses SQLite backup rather than copying a changing database file.

```bash
python3 lab/backup.py seed
python3 lab/backup.py restore | tee evidence/latest-healthy.json
```

**Expected result:** The latest backup is 002.db and all three orders are present.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Corrupt the newest copy and remove primary access

Corrupt the test backup, not a real repository. The older copy and its manifest remain intact.

```bash
printf "corruption" > lab/backups/002.db
mv lab/primary.db lab/primary-unavailable.db
python3 lab/backup.py restore | tee evidence/fallback.json
```

**Expected result:** 002.db fails checksum, 001.db is selected, and acknowledged order 3 is missing.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Verify RPO honestly and preserve the surviving copy

The declared lab budget permits one lost write. A zero-loss objective would fail this recovery.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
x=json.loads(Path("evidence/fallback.json").read_text())
assert x["lost_acknowledged_ids"]==[3]
assert x["rpo_one_write_met"]
print("RPO: ONE ACKNOWLEDGED WRITE LOST; NOT ZERO LOSS")
PYCODE
cp lab/restored.db lab/recovery-candidate.db
```

**Expected result:** The older backup recovers two records and satisfies only the explicitly stated one-write budget.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare immutable Object Lock storage with separate write/delete credentials and offline backup copies. The local drill does not simulate compromise resistance: enforce deletion denial using distinct identities in the real storage backend, and keep encryption-key recovery independent of primary credentials. Record restore_ms as local restore duration, not end-to-end service RTO.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a recent backup is corrupted and the primary credentials are compromised; restore from an older isolated backup and verify integrity and RPO. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
