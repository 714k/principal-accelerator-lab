# 022. Reproducible builds

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 022
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/022-reproducible-builds/README.md).

## What to do

Design a hermetic build process and a record of dependencies and tools as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A mutable dependency gives different outputs from identical source. You will build real deterministic tar artifacts from local dependency bytes, demonstrate divergence, then pin and verify the dependency hash. The build reads only local files, so it needs no registry or compiler.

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
cd python/01-principal-devops-platform-cicd/022-reproducible-builds
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/source.txt`**

```bash
mkdir -p lab
cat > lab/source.txt <<'LABFILE'
service entrypoint
LABFILE
```

**`lab/dependency.txt`**

```bash
mkdir -p lab
cat > lab/dependency.txt <<'LABFILE'
parser version one
LABFILE
```

**`lab/build.py`**

```bash
mkdir -p lab
cat > lab/build.py <<'LABFILE'
import hashlib,io,sys,tarfile
from pathlib import Path
mode,out=sys.argv[1:]
dep=Path('lab/dependency.txt').read_bytes()
if mode=='pinned':
    expected=Path('lab/dependency.sha256').read_text().strip()
    assert hashlib.sha256(dep).hexdigest()==expected, 'dependency checksum mismatch'
with tarfile.open(out,'w',format=tarfile.USTAR_FORMAT) as archive:
    for name in ['source.txt','dependency.txt']:
        data=(Path('lab')/name).read_bytes(); item=tarfile.TarInfo(name)
        item.size=len(data); item.mtime=0; item.uid=item.gid=0; item.uname=item.gname=''
        archive.addfile(item,io.BytesIO(data))
print(hashlib.sha256(Path(out).read_bytes()).hexdigest())
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Reproduce divergence from mutable input

Keep the source fixed and change only the dependency.

```bash
cp lab/dependency.txt lab/dependency-original.txt
python3 lab/build.py mutable lab/build-a.tar | tee evidence/hash-a.txt
printf "parser version two\n" > lab/dependency.txt
python3 lab/build.py mutable lab/build-b.tar | tee evidence/hash-b.txt
if cmp lab/build-a.tar lab/build-b.tar; then exit 1; fi
```

**Expected result:** The artifacts differ; the dependency mutation is visible in their digests.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Pin the original dependency bytes

Record the expected hash outside the mutable build input.

```bash
cp lab/dependency-original.txt lab/dependency.txt
python3 - <<'PYCODE'
import hashlib
from pathlib import Path
Path("lab/dependency.sha256").write_text(hashlib.sha256(Path("lab/dependency.txt").read_bytes()).hexdigest())
PYCODE
python3 lab/build.py pinned lab/pinned-a.tar | tee evidence/pinned-a.txt
python3 lab/build.py pinned lab/pinned-b.tar | tee evidence/pinned-b.txt
cmp lab/pinned-a.tar lab/pinned-b.tar
```

**Expected result:** Both pinned builds have identical bytes, including normalized archive metadata.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Reject a later dependency mutation

A pin is enforced only if the build checks it before producing an artifact.

```bash
printf "unapproved replacement\n" > lab/dependency.txt
if python3 lab/build.py pinned lab/rejected.tar > evidence/rejected.txt 2>&1; then exit 1; fi
```

**Expected result:** The build fails with dependency checksum mismatch instead of silently changing the artifact.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Record Python version, OS, and archive format alongside hashes. This demonstrates reproducibility on the current toolchain; compare independent clean builders before claiming portability. For container builds, additionally pin the base digest, dependency resolver, architecture, and timestamps, and disable build-step networking after prefetch.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a mutable dependency changes between two runs; detect the divergence and reproduce the artifact from pinned inputs. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
