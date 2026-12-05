# 026. Immutable artifact promotion

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 026
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/026-immutable-artifact-promotion/README.md).

## What to do

Design a workflow for promoting the same artifact across environments with supporting evidence as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

You build one artifact and promote it through dev, staging, and a production-like directory. A release manifest pins the artifact hash and a configuration schema. You will copy and verify actual bytes, reject a rebuild/tamper attempt, and restore a prior approved artifact. Directories stand in for environments; no remote publication occurs.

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
cd python/01-principal-devops-platform-cicd/026-immutable-artifact-promotion
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/artifact.txt`**

```bash
mkdir -p lab
cat > lab/artifact.txt <<'LABFILE'
release-r1
LABFILE
```

**`lab/config.json`**

```bash
mkdir -p lab
cat > lab/config.json <<'LABFILE'
{
  "schema_version": 1,
  "endpoint": "https://api.example.invalid",
  "timeout_ms": 1000
}
LABFILE
```

**`lab/promote.py`**

```bash
mkdir -p lab
cat > lab/promote.py <<'LABFILE'
import hashlib,json,sys
from pathlib import Path
mode=sys.argv[1]; artifact=Path('lab/artifact.txt')
digest=hashlib.sha256(artifact.read_bytes()).hexdigest()
manifest=Path('lab/release.json')
if mode=='record':
    manifest.write_text(json.dumps({'digest':digest,'config_schema':1})); print(digest)
else:
    approved=json.loads(manifest.read_text()); config=json.loads(Path('lab/config.json').read_text())
    assert digest==approved['digest'], 'artifact digest differs from approved release'
    assert config.get('schema_version')==approved['config_schema'] and config.get('timeout_ms',0)>0, 'incompatible configuration'
    dest=Path('lab/environments')/mode; dest.mkdir(parents=True,exist_ok=True)
    (dest/'artifact.txt').write_bytes(artifact.read_bytes()); (dest/'config.json').write_text(json.dumps(config))
    print(json.dumps({'environment':mode,'digest':digest}))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Record once and promote unchanged bytes

The record operation represents release approval; later stages must never recreate it automatically.

```bash
python3 lab/promote.py record | tee evidence/approved-digest.txt
cp lab/artifact.txt lab/approved-artifact.txt
python3 lab/promote.py dev | tee evidence/dev.json
python3 lab/promote.py staging | tee evidence/staging.json
```

**Expected result:** Both stages report the same digest.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Reject a production-like rebuild

Mutating bytes between stages represents an environment-specific rebuild or moved tag.

```bash
printf "environment-specific rebuild\n" > lab/artifact.txt
if python3 lab/promote.py production > evidence/rebuild-blocked.txt 2>&1; then exit 1; fi
```

**Expected result:** The gate fails with artifact digest differs from approved release.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Restore the approved artifact and promote

Keep configuration separately validated rather than embedding environment secrets in rebuilt artifacts.

```bash
cp lab/approved-artifact.txt lab/artifact.txt
python3 lab/promote.py production | tee evidence/production.json
cmp lab/environments/dev/artifact.txt lab/environments/production/artifact.txt
```

**Expected result:** Dev and production-like artifacts are byte-identical.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Try timeout_ms=0 in lab/config.json and verify promotion is rejected without changing the artifact. Compare directory copying with OCI digest promotion. A digest alone does not establish source provenance or signer trust; include signed attestations before a real release.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which an environment tries to rebuild the artifact or alter its configuration; verify the digest and provenance and prevent inconsistent promotion. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
