# 003. Platform contracts and APIs

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 003
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/003-platform-contracts-and-apis/README.md).

## What to do

Design versioned contracts for provisioning, quotas, and responsibilities as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

The platform provisioning API returns queue_name and quota. Billing consumes queue_name, so removing it is a breaking change even if the new API schema is valid. You will store provider contracts and consumer expectations as JSON, then build a local compatibility gate. This lab tests contract compatibility rather than running an HTTP server.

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
cd python/01-principal-devops-platform-cicd/003-platform-contracts-and-apis
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/provider-v1.json`**

```bash
mkdir -p lab
cat > lab/provider-v1.json <<'LABFILE'
{
  "version": "v1",
  "fields": {
    "queue_name": "string",
    "quota": "integer"
  }
}
LABFILE
```

**`lab/provider-broken.json`**

```bash
mkdir -p lab
cat > lab/provider-broken.json <<'LABFILE'
{
  "version": "v2",
  "fields": {
    "queue_id": "string",
    "quota": "integer"
  }
}
LABFILE
```

**`lab/provider-compatible.json`**

```bash
mkdir -p lab
cat > lab/provider-compatible.json <<'LABFILE'
{
  "version": "v2",
  "fields": {
    "queue_name": "string",
    "queue_id": "string",
    "quota": "integer"
  }
}
LABFILE
```

**`lab/consumers.json`**

```bash
mkdir -p lab
cat > lab/consumers.json <<'LABFILE'
{
  "checkout": {
    "quota": "integer"
  },
  "billing": {
    "queue_name": "string"
  }
}
LABFILE
```

**`lab/check.py`**

```bash
mkdir -p lab
cat > lab/check.py <<'LABFILE'
import json,sys
from pathlib import Path
provider=json.loads(Path(sys.argv[1]).read_text())
consumers=json.loads(Path('lab/consumers.json').read_text())
errors=[]
for team,fields in consumers.items():
    for name,typ in fields.items():
        if provider['fields'].get(name)!=typ:
            errors.append({'consumer':team,'field':name,'required_type':typ})
print(json.dumps({'provider':provider['version'],'compatible':not errors,'errors':errors},indent=2))
sys.exit(bool(errors))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Verify the baseline contract

The gate checks only fields used by each consumer, including their types.

```bash
python3 lab/check.py lab/provider-v1.json | tee evidence/baseline.json
```

**Expected result:** compatible is true and errors is empty.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Try to remove the used field

Run the gate as a pipeline would: a nonzero exit blocks later deployment.

```bash
if python3 lab/check.py lab/provider-broken.json > evidence/broken.json; then exit 1; fi
cat evidence/broken.json
```

**Expected result:** Billing is identified as the consumer that still needs queue_name; the gate exits 1.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Keep compatibility while introducing v2

The additive contract retains queue_name while introducing queue_id. Save both gate results for the migration decision.

```bash
python3 lab/check.py lab/provider-compatible.json | tee evidence/compatible.json
python3 lab/check.py lab/provider-v1.json | tee evidence/rollback.json
```

**Expected result:** Both provider versions satisfy both consumers, so application rollback remains possible.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Extend lab/consumers.json with a migrated Billing expectation for queue_id, then rerun every provider/consumer combination before retiring queue_name. A field-name checker misses status codes, optionality, and behavioral changes; compare it with OpenAPI/oasdiff or Pact. Add real request fixtures and HTTP latency measurements before claiming the full API SLO.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a version removes a field used by a consumer; reject the incompatible change and migrate consumers with temporary compatibility. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
