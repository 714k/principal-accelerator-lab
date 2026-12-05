# 046. Reliable asynchronous processing

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 046
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/046-reliable-asynchronous-processing/README.md).

## What to do

Design event contracts, idempotency, and failed-message handling as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout receives duplicate and out-of-order events, and Billing receives an independent event. You will use a real SQLite transaction to commit each inbox ID and business effect together, quarantine gaps/poison messages, crash after commit before acknowledgment, and replay safely. A JSON input array models broker deliveries.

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
cd python/01-principal-devops-platform-cicd/046-reliable-asynchronous-processing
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
    "id": "a2",
    "entity": "checkout",
    "version": 2,
    "amount": 20
  },
  {
    "id": "a1",
    "entity": "checkout",
    "version": 1,
    "amount": 10
  },
  {
    "id": "a1",
    "entity": "checkout",
    "version": 1,
    "amount": 10
  },
  {
    "id": "a3",
    "entity": "checkout",
    "version": 3,
    "amount": "bad"
  },
  {
    "id": "b1",
    "entity": "billing",
    "version": 1,
    "amount": 7
  }
]
LABFILE
```

**`lab/consume.py`**

```bash
mkdir -p lab
cat > lab/consume.py <<'LABFILE'
import json,sqlite3,sys
from pathlib import Path
mode,file=sys.argv[1:]; db=sqlite3.connect('lab/consumer.db')
db.executescript('CREATE TABLE IF NOT EXISTS inbox(id TEXT PRIMARY KEY); CREATE TABLE IF NOT EXISTS state(entity TEXT PRIMARY KEY,version INTEGER,total INTEGER);')
results=[]; failed=[]
for event in json.loads(Path(file).read_text()):
    if db.execute('SELECT 1 FROM inbox WHERE id=?',(event['id'],)).fetchone():
        results.append({'id':event['id'],'status':'duplicate'}); continue
    old=db.execute('SELECT version,total FROM state WHERE entity=?',(event['entity'],)).fetchone() or (0,0)
    reason='invalid amount' if not isinstance(event['amount'],int) else ('version gap' if event['version']!=old[0]+1 else None)
    if reason:
        failed.append({**event,'reason':reason}); continue
    with db:
        db.execute('INSERT INTO inbox VALUES (?)',(event['id'],))
        db.execute('INSERT OR REPLACE INTO state VALUES (?,?,?)',(event['entity'],event['version'],old[1]+event['amount']))
    if mode=='crash':
        print('CRASH AFTER COMMIT BEFORE ACK: '+event['id']); db.close(); sys.exit(2)
    results.append({'id':event['id'],'status':'committed'})
Path('lab/dead-letter.json').write_text(json.dumps(failed,indent=2))
state=db.execute('SELECT entity,version,total FROM state ORDER BY entity').fetchall(); db.close()
print(json.dumps({'results':results,'quarantined':failed,'state':state},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Crash after the first durable effect

The version-2 event is initially a gap. Version 1 commits, then the process exits before the simulated acknowledgment.

```bash
if python3 lab/consume.py crash lab/events.json > evidence/crash.txt; then exit 1; fi
python3 lab/consume.py deliver lab/events.json | tee evidence/redelivery.json
```

**Expected result:** Repeated a1 deliveries are duplicates; Checkout total remains 10, Billing is 7, and a2/a3 are quarantined.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Repair and replay quarantined messages

Sort the deferred events by entity/version and fix the poison payload. Preserve original event IDs so deduplication remains meaningful.

```bash
cp lab/dead-letter.json evidence/original-dead-letter.json
python3 - <<'PYCODE'
import json
from pathlib import Path
x=json.loads(Path("lab/dead-letter.json").read_text())
for e in x:
 e.pop("reason",None)
 if e["id"]=="a3": e["amount"]=30
x.sort(key=lambda e:(e["entity"],e["version"]))
Path("lab/replay.json").write_text(json.dumps(x))
PYCODE
python3 lab/consume.py deliver lab/replay.json | tee evidence/replay.json
```

**Expected result:** Checkout reaches version 3 and total 60. Billing remains version 1 and total 7.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Replay again to prove duplicate-effect prevention

The repaired deliveries must also be idempotent, not just the initial message.

```bash
python3 lab/consume.py deliver lab/replay.json | tee evidence/replay-again.json
```

**Expected result:** Both replay events are duplicates and business totals do not change.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare an inbox transaction with producer-only deduplication. In a broker integration acknowledge after commit, persist quarantine before acknowledging a failed delivery, and bound retries. This local script writes quarantine only at normal completion; a production crash-safe dead-letter path requires durable broker/database coordination.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a duplicate message arrives out of order and another cannot be processed; prevent duplicate effects and recover the failed message with traceability. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
