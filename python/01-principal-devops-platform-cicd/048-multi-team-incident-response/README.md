# 048. Multi-team incident response

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 048
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/048-multi-team-incident-response/README.md).

## What to do

Design a protocol for coordination, escalation, and decision logging as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout and Billing report conflicting symptoms from one shared outage. You will run a tabletop incident with explicit roles and a timestamped event ledger, then compute detection/acknowledgment/recovery intervals. The supplied timeline is a rehearsal fixture; replace it with actual observations during your drill.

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
cd python/01-principal-devops-platform-cicd/048-multi-team-incident-response
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/roles.json`**

```bash
mkdir -p lab
cat > lab/roles.json <<'LABFILE'
{
  "commander": "platform-lead",
  "operations": [
    "checkout-owner",
    "billing-owner"
  ],
  "communications": "support-lead"
}
LABFILE
```

**`lab/timeline.csv`**

```bash
mkdir -p lab
cat > lab/timeline.csv <<'LABFILE'
seconds,event,owner,critical_success
0,impact-start,monitor,0.50
15,detected,checkout-owner,0.50
25,acknowledged,platform-lead,0.50
40,dependency-confirmed,billing-owner,0.50
60,containment,checkout-owner,0.90
90,recovered,platform-lead,1.00
LABFILE
```

**`lab/analyze.py`**

```bash
mkdir -p lab
cat > lab/analyze.py <<'LABFILE'
import csv,json
from pathlib import Path
roles=json.loads(Path('lab/roles.json').read_text()); rows=list(csv.DictReader(Path('lab/timeline.csv').open()))
events={r['event']:r for r in rows}
assert events['acknowledged']['owner']==roles['commander'], 'unclear incident command'
assert all(int(rows[i]['seconds'])<=int(rows[i+1]['seconds']) for i in range(len(rows)-1)), 'unordered timeline'
start=int(events['impact-start']['seconds'])
assert float(events['recovered']['critical_success'])>=0.99, 'recovery SLO not met'
print(json.dumps({'commander':roles['commander'],'detection_s':int(events['detected']['seconds'])-start,
 'acknowledgment_after_detection_s':int(events['acknowledged']['seconds'])-int(events['detected']['seconds']),
 'recovery_from_impact_s':int(events['recovered']['seconds'])-start,'decisions':rows},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Assign roles before injecting the incident

Open lab/roles.json in your editor and replace the role names with rehearsal participants, or retain the supplied names for a solo exercise.

```bash
python3 -m json.tool lab/roles.json
python3 lab/analyze.py | tee evidence/tabletop-baseline.json
```

**Expected result:** The supplied fixture has detection 15 s, acknowledgment after detection 10 s, and recovery 90 s.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Prove recovery cannot be declared from an optimistic message

Lower the recovered user-success metric while leaving the recovered event label unchanged.

```bash
cp lab/timeline.csv lab/original-timeline.csv
python3 - <<'PYCODE'
from pathlib import Path
p=Path("lab/timeline.csv"); p.write_text(p.read_text().replace("90,recovered,platform-lead,1.00","90,recovered,platform-lead,0.80"))
PYCODE
if python3 lab/analyze.py > evidence/false-recovery.txt 2>&1; then exit 1; fi
```

**Expected result:** The analyzer rejects the claimed recovery because user impact remains above the allowed threshold.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Restore verified recovery and review the decision chain

Use the original fixture for a passing example, then rerun the drill with real measured events rather than rewriting measurements to obtain a pass.

```bash
cp lab/original-timeline.csv lab/timeline.csv
python3 lab/analyze.py | tee evidence/verified-timeline.json
```

**Expected result:** The timeline passes, and ownership plus impact evidence explains the recovery declaration.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Create lab/postmortem.md with hypothesis, confirming evidence, containment choice, rollback, communication gaps, and actions with owners/dates. Compare one incident commander with independent team-led responses. This tabletop does not measure a live service outage or actual paging delivery.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which an outage affects services with different owners and conflicting signals; identify the incident owner, contain the impact, and reconstruct the timeline using metrics. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
