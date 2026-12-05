# 002. Multi-team golden paths

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 002
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/002-multi-team-golden-paths/README.md).

## What to do

Design versioned templates for services, deployments, and observability as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout and Billing start from one service template. You will create a tiny template renderer using Python file operations so you can see exactly how version metadata and drift checks work. The template generates a JSON service configuration; it does not scaffold an entire production application.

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
cd python/01-principal-devops-platform-cicd/002-multi-team-golden-paths
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/template-v1.json`**

```bash
mkdir -p lab
cat > lab/template-v1.json <<'LABFILE'
{
  "template_version": "v1",
  "health_path": "/health",
  "replicas": 2,
  "owner": "REPLACE_TEAM"
}
LABFILE
```

**`lab/template-v2.json`**

```bash
mkdir -p lab
cat > lab/template-v2.json <<'LABFILE'
{
  "template_version": "v2",
  "health_path": "/health",
  "replicas": 3,
  "owner": "REPLACE_TEAM"
}
LABFILE
```

**`lab/render.py`**

```bash
mkdir -p lab
cat > lab/render.py <<'LABFILE'
import json, sys
from pathlib import Path
version, service, team = sys.argv[1:]
x = json.loads(Path(f'lab/template-{version}.json').read_text())
x['owner'] = team
p = Path('lab/generated') / service
p.mkdir(parents=True, exist_ok=True)
(p/'service.json').write_text(json.dumps(x, indent=2)+'\n')
print(json.dumps({'service':service,'template':version,'path':str(p/'service.json')}))
LABFILE
```

**`lab/check.py`**

```bash
mkdir -p lab
cat > lab/check.py <<'LABFILE'
import json, sys
from pathlib import Path
service = sys.argv[1]
actual=json.loads((Path('lab/generated')/service/'service.json').read_text())
expected=json.loads(Path(f"lab/template-{actual['template_version']}.json").read_text())
expected['owner']=actual['owner']
drift={k:{'expected':v,'actual':actual.get(k)} for k,v in expected.items() if actual.get(k)!=v}
print(json.dumps({'service':service,'drift':drift}))
sys.exit(bool(drift))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Generate both services

The renderer substitutes owner metadata and writes each service into its own directory.

```bash
python3 lab/render.py v1 checkout team-a
python3 lab/render.py v1 billing team-b
python3 lab/check.py checkout | tee evidence/baseline.json
```

**Expected result:** The baseline drift object is empty; both configurations refer to template v1.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Introduce a manual customization

Edit the generated file rather than the source template. This is the concrete meaning of template drift.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/generated/checkout/service.json"); x=json.loads(p.read_text()); x["replicas"]=9; p.write_text(json.dumps(x))
PYCODE
if python3 lab/check.py checkout > evidence/drift.json; then exit 1; fi
```

**Expected result:** The checker exits nonzero and reports replicas expected 2, actual 9.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Upgrade one consumer and restore it

Rendering v2 deliberately replaces the manual change. In a real template updater, review customization conflicts rather than overwriting them silently.

```bash
python3 lab/render.py v2 checkout team-a
python3 lab/check.py checkout | tee evidence/upgrade.json
python3 lab/check.py billing | tee evidence/billing-unaffected.json
cp lab/generated/checkout/service.json evidence/v2.json
python3 lab/render.py v1 checkout team-a
```

**Expected result:** Checkout has three replicas in v2, Billing remains on v1, and Checkout can return to the original v1 output.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare this transparent renderer with Copier updates before choosing a production tool. Add a separate customization file with rule ID, approver, and expiry so authorized overrides survive regeneration; test expired and wrong-team exceptions. Connect generated replicas to a runnable service before claiming availability during upgrade.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which one team needs an exception to the template while another remains on an older version; generate two services, detect drift, and migrate one without interrupting the other. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
