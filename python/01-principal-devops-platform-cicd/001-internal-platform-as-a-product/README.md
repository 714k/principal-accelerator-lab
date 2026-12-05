# 001. Internal platform as a product

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 001
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/001-internal-platform-as-a-product/README.md).

## What to do

Design a catalog of capabilities, owners, and self-service contracts as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

You are the platform owner for Checkout (team A) and Billing (team B). Both request a managed queue. Checkout needs contract v2; Billing must stay on v1. You will build a local self-service CLI: the catalog advertises supported versions, a JSON Schema validates requests, and a persistent JSON inventory represents provisioned queues. Provisioning here creates inventory records, not cloud queues. This isolates the versioning and governance problem without requiring a cloud account.

## Tools and prerequisites

Python 3.11+; a terminal running Bash; jsonschema 4.26.0. No Docker is needed for this contract lab. Install the validator in an isolated environment using the commands below. [Validator documentation](https://python-jsonschema.readthedocs.io/en/stable/validate/).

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
cd python/01-principal-devops-platform-cicd/001-internal-platform-as-a-product
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install "jsonschema==4.26.0"
python3 -m pip freeze > evidence/python-packages.txt
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/request.schema.json`**

```bash
mkdir -p lab
cat > lab/request.schema.json <<'LABFILE'
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "required": [
    "service",
    "team",
    "capability",
    "version",
    "quota"
  ],
  "additionalProperties": false,
  "properties": {
    "service": {
      "enum": [
        "checkout",
        "billing"
      ]
    },
    "team": {
      "enum": [
        "team-a",
        "team-b"
      ]
    },
    "capability": {
      "const": "queue"
    },
    "version": {
      "type": "string"
    },
    "quota": {
      "type": "integer",
      "minimum": 1
    }
  }
}
LABFILE
```

**`lab/catalog.json`**

```bash
mkdir -p lab
cat > lab/catalog.json <<'LABFILE'
{
  "queue": {
    "owner": "platform-team",
    "versions": {
      "v1": {
        "max_quota": 10,
        "inputs": [
          "quota"
        ],
        "outputs": [
          "queue_name"
        ],
        "deprecation_date": "2027-06-30"
      },
      "v2": {
        "max_quota": 20,
        "inputs": [
          "quota"
        ],
        "outputs": [
          "queue_name",
          "dead_letter_queue"
        ],
        "deprecation_date": null
      }
    }
  }
}
LABFILE
```

**`lab/checkout.json`**

```bash
mkdir -p lab
cat > lab/checkout.json <<'LABFILE'
{
  "service": "checkout",
  "team": "team-a",
  "capability": "queue",
  "version": "v2",
  "quota": 8
}
LABFILE
```

**`lab/billing.json`**

```bash
mkdir -p lab
cat > lab/billing.json <<'LABFILE'
{
  "service": "billing",
  "team": "team-b",
  "capability": "queue",
  "version": "v1",
  "quota": 4
}
LABFILE
```

**`lab/incompatible.json`**

```bash
mkdir -p lab
cat > lab/incompatible.json <<'LABFILE'
{
  "service": "billing",
  "team": "team-b",
  "capability": "queue",
  "version": "v3",
  "quota": 4
}
LABFILE
```

**`lab/provision.py`**

```bash
mkdir -p lab
cat > lab/provision.py <<'LABFILE'
import json, sys, time
from pathlib import Path
from jsonschema import validate
request = json.loads(Path(sys.argv[1]).read_text())
validate(request, json.loads(Path('lab/request.schema.json').read_text()))
catalog = json.loads(Path('lab/catalog.json').read_text())
versions = catalog[request['capability']]['versions']
if request['version'] not in versions:
    print('REJECT unsupported version; inventory unchanged')
    sys.exit(2)
if request['quota'] > versions[request['version']]['max_quota']:
    print('REJECT quota exceeded; inventory unchanged')
    sys.exit(2)
started = time.perf_counter()
path = Path('lab/inventory.json')
inventory = json.loads(path.read_text()) if path.exists() else {}
name = request['service']
record = {**request, 'queue_name': name + '-queue'}
unchanged = inventory.get(name) == record
inventory[name] = record
path.write_text(json.dumps(inventory, indent=2) + '\n')
print(json.dumps({'service':name, 'action':'unchanged' if unchanged else 'provisioned',
                  'version':request['version'], 'inventory_size':len(inventory),
                  'duration_ms':round((time.perf_counter()-started)*1000,3)}))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Validate and onboard both consumers

Run the CLI from the exercise directory. It reads the request file named on the command line; JSON Schema checks its shape, then the catalog checks supported versions and quotas.

```bash
python3 lab/provision.py lab/checkout.json | tee evidence/checkout.json
python3 lab/provision.py lab/billing.json | tee evidence/billing.json
python3 -m json.tool lab/inventory.json
```

**Expected result:** The inventory has exactly two services: Checkout uses v2 and Billing v1. Each output includes the measured local provisioning duration.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Prove idempotency and reject the incompatible request

Reusing a service name must update the same inventory slot. A rejected request must not overwrite Billing.

```bash
cp lab/inventory.json evidence/before-rejection.json
python3 lab/provision.py lab/billing.json | tee evidence/repeat.json
if python3 lab/provision.py lab/incompatible.json > evidence/rejected.txt 2>&1; then
  echo "Unexpected acceptance"; exit 1
fi
cmp lab/inventory.json evidence/before-rejection.json
```

**Expected result:** The repeated request says unchanged; v3 exits with status 2. cmp exits successfully, proving the rejection left the inventory intact.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Migrate Billing and roll back its contract

Create a separate v2 request, keeping the original v1 fixture as the rollback input. Checkout must retain its own version.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
x=json.loads(Path("lab/billing.json").read_text()); x["version"]="v2"
Path("lab/billing-v2.json").write_text(json.dumps(x))
PYCODE
python3 lab/provision.py lab/billing-v2.json | tee evidence/migrate.json
python3 lab/provision.py lab/billing.json | tee evidence/rollback.json
python3 -m json.tool lab/inventory.json
```

**Expected result:** Billing moves to v2 then back to v1; Checkout remains v2 and inventory size stays two.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Add a real Compose or cloud provisioning adapter only after these contract checks pass. The local duration is CLI latency, not time to real production. For the full SPEC, add a catalog-versus-live inventory comparison, a quota exception with owner/approver/expiry evaluated using a fixed test clock, and continuous service probes during migration. Compare a shared v2-only catalog with the coexistence design and explain why v2-only breaks Billing.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which two teams require incompatible versions of a capability; onboard two services without manual steps and measure adoption and time to production. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
