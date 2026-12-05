# 032. Multi-environment configuration management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 032
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/032-multi-environment-configuration/README.md).

## What to do

Design a versioned configuration hierarchy and compatibility validation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Billing needs a required timeout in every environment. A production override removes it, so validation must inspect the merged result rather than only the override. You will implement merge, validation, and per-service reload state using JSON files. Reloading writes an effective-config snapshot; it does not restart a process.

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
cd python/01-principal-devops-platform-cicd/032-multi-environment-configuration
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/base.json`**

```bash
mkdir -p lab
cat > lab/base.json <<'LABFILE'
{
  "schema_version": 1,
  "endpoint": "https://api.example.invalid",
  "timeout_ms": 1000
}
LABFILE
```

**`lab/production.json`**

```bash
mkdir -p lab
cat > lab/production.json <<'LABFILE'
{
  "timeout_ms": null
}
LABFILE
```

**`lab/configure.py`**

```bash
mkdir -p lab
cat > lab/configure.py <<'LABFILE'
import hashlib,json,sys
from pathlib import Path
service,overlay=sys.argv[1:]
config=json.loads(Path('lab/base.json').read_text()); override=json.loads(Path(overlay).read_text())
for key,value in override.items():
    if value is None: config.pop(key,None)
    else: config[key]=value
assert config.get('schema_version')==1, 'unsupported config schema'
assert isinstance(config.get('timeout_ms'),int) and config['timeout_ms']>0, 'missing/invalid timeout_ms'
assert isinstance(config.get('endpoint'),str), 'missing endpoint'
encoded=json.dumps(config,sort_keys=True); target=Path('lab/effective'); target.mkdir(exist_ok=True)
(target/(service+'.json')).write_text(encoded)
print(json.dumps({'service':service,'config':config,'config_hash':hashlib.sha256(encoded.encode()).hexdigest()}))
LABFILE
```

**`lab/empty.json`**

```bash
mkdir -p lab
cat > lab/empty.json <<'LABFILE'
{}
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Load valid baseline configurations

The empty override preserves the shared base. Each service has its own effective snapshot.

```bash
python3 lab/configure.py checkout lab/empty.json | tee evidence/checkout.json
python3 lab/configure.py billing lab/empty.json | tee evidence/billing.json
cp lab/effective/billing.json evidence/last-valid.json
```

**Expected result:** Both services load timeout_ms 1000 and record the effective hash.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Reject the invalid production override

Null means deletion in this lab merge convention. Validation runs after deletion but before effective state changes.

```bash
if python3 lab/configure.py billing lab/production.json > evidence/rejected.txt 2>&1; then exit 1; fi
cmp lab/effective/billing.json evidence/last-valid.json
```

**Expected result:** The command fails with missing/invalid timeout_ms, and Billing keeps its previous effective configuration.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Apply a compatible scoped update and restore it

Change Billing only; Checkout keeps its own snapshot.

```bash
printf '{"timeout_ms":500}\n' > lab/production.json
python3 lab/configure.py billing lab/production.json | tee evidence/updated.json
python3 lab/configure.py billing lab/empty.json | tee evidence/restored.json
cmp lab/effective/billing.json evidence/last-valid.json
```

**Expected result:** Billing moves to 500 then returns to 1000 without touching Checkout.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare JSON Schema validation with typed configuration. For Kubernetes, validate rendered Kustomize output and confirm the application actually reloads: changing a ConfigMap alone does not prove live adoption. Record effective hash from the process, not just from its deployment object.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a production override removes a required parameter; reject the configuration and restore the last valid version without restarting all services. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
