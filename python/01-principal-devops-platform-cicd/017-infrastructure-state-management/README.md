# 017. Infrastructure state management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 017
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/017-infrastructure-state-management/README.md).

## What to do

Design a storage, locking, and recovery strategy for shared state as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Two automation jobs target the same infrastructure state. You will use a real operating-system file lock, stop a writer midway, and recover a resource created before state persistence. This demonstrates the concurrency/reconciliation pattern locally; a remote OpenTofu backend has its own locking and transaction semantics.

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
cd python/01-principal-devops-platform-cicd/017-infrastructure-state-management
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/worker.py`**

```bash
mkdir -p lab
cat > lab/worker.py <<'LABFILE'
import fcntl,json,sys,time
from pathlib import Path
mode=sys.argv[1]
with open('lab/state.lock','w') as lock:
    try: fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
    except BlockingIOError:
        print('LOCK BUSY: another writer owns this state'); sys.exit(2)
    print('LOCK ACQUIRED',flush=True)
    Path('lab/live-resource.json').write_text(json.dumps({'id':'queue-1','owner':'platform'}))
    if mode=='slow': time.sleep(30)
    Path('lab/state.json').write_text(Path('lab/live-resource.json').read_text())
    print('STATE RECONCILED')
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Start a writer and wait for its real lock

This step uses Bash background processes; keep the same terminal for the next step so writer_pid remains defined.

```bash
python3 lab/worker.py slow > evidence/first-writer.txt 2>&1 &
writer_pid=$!
for attempt in 1 2 3 4 5; do
  if test -f lab/live-resource.json; then break; fi
  sleep 1
done
cat evidence/first-writer.txt
```

**Expected result:** The log says LOCK ACQUIRED and live-resource.json exists before state.json is written.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Reject a concurrent writer and interrupt the first

The contender must fail instead of silently writing over the first process. Killing the owner releases the OS lock.

```bash
if python3 lab/worker.py fast > evidence/contender.txt; then exit 1; fi
kill "$writer_pid"
wait "$writer_pid" || true
cat evidence/contender.txt
python3 -m json.tool lab/live-resource.json
```

**Expected result:** The contender prints LOCK BUSY. The actual resource record survives the interrupted job.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Reconcile without deleting the existing resource

The recovery worker reuses the same fixed resource identity and restores state under a fresh lock.

```bash
cp lab/live-resource.json evidence/resource-before-recovery.json
python3 lab/worker.py fast | tee evidence/recovery.txt
cmp lab/state.json lab/live-resource.json
cmp lab/live-resource.json evidence/resource-before-recovery.json
```

**Expected result:** State and live resource match, and resource identity/content did not change during recovery.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

This lab requires Linux/macOS/WSL because fcntl is POSIX-specific. Do not use it as distributed locking over arbitrary network filesystems. Compare with a remote backend that supports locking; inspect real resources before state import and never force-unlock a live writer. Preserve backend snapshots and test recovery-reader access separately.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which two automation processes try to modify the same resource and one fails midway; prevent concurrent writes and recover state without destroying existing resources. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
