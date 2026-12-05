# 030. Feature flag governance

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 030
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/030-feature-flag-governance/README.md).

## What to do

Design a flag contract with owners, expiration, and safe evaluation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A critical feature must use a safe default if its flag provider is unavailable. An expired flag must be visible to governance even if a cached value exists. You will evaluate a local provider response with a supplied time and provider state, preserving typed defaults.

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
cd python/01-principal-devops-platform-cicd/030-feature-flag-governance
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/flags.json`**

```bash
mkdir -p lab
cat > lab/flags.json <<'LABFILE'
{
  "new-payment": {
    "value": true,
    "default": false,
    "owner": "billing-owner",
    "expires": 130
  },
  "new-checkout": {
    "value": true,
    "default": false,
    "owner": "checkout-owner",
    "expires": 200
  }
}
LABFILE
```

**`lab/evaluate.py`**

```bash
mkdir -p lab
cat > lab/evaluate.py <<'LABFILE'
import json,sys
from pathlib import Path
clock=int(sys.argv[1]); available=sys.argv[2]=='online'; flags=json.loads(Path('lab/flags.json').read_text()); out={}
for key,flag in flags.items():
    assert isinstance(flag['default'],bool) and isinstance(flag['value'],bool)
    expired=clock>=flag['expires']
    value=flag['value'] if available and not expired else flag['default']
    out[key]={'value':value,'reason':'expired' if expired else ('provider' if available else 'fallback'),
              'owner':flag['owner']}
print(json.dumps({'clock':clock,'provider_online':available,'flags':out},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Evaluate healthy provider values

At clock 110 both flags are valid and the provider is reachable.

```bash
python3 lab/evaluate.py 110 online | tee evidence/online.json
```

**Expected result:** Both evaluations return true with reason provider.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Lose the provider and expire a flag

Outage fallback is distinct from flag lifecycle expiry; preserve both reasons.

```bash
python3 lab/evaluate.py 110 offline | tee evidence/outage.json
python3 lab/evaluate.py 140 online | tee evidence/expired.json
```

**Expected result:** During outage both values are false. At 140 new-payment is expired even though the provider is online.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Restore provider behavior without reviving expired configuration

At 140 Checkout may recover its provider value, but Billing must retain its expired flag default.

```bash
python3 lab/evaluate.py 140 offline > evidence/outage-after-expiry.json
python3 lab/evaluate.py 140 online | tee evidence/recovery.json
```

**Expected result:** Only new-checkout returns to true; new-payment remains false with reason expired.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare safe defaults with last-known-good caching per flag; cached enablement is not automatically safe on a payment path. For an OpenFeature integration, implement the same typed fallback and expose provider/expiry reason metrics. This fixture does not measure network timeout bounds or SDK cache behavior.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which the flag service fails and an obsolete flag alters a critical path; apply safe defaults and detect the expired flag. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
