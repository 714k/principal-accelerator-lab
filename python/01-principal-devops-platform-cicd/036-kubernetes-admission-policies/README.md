# 036. Kubernetes admission policies

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 036
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/036-kubernetes-admission-policies/README.md).

## What to do

Design versioned policies for identity, images, and resources as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

An admission webhook can disappear exactly when a team submits an update. You will run a real local HTTP policy endpoint and an admission client that implements Fail versus Ignore behavior on transport failure. The policy rejects missing resource limits for both teams. This is a webhook protocol model, not a Kubernetes API-server integration.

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
cd python/01-principal-devops-platform-cicd/036-kubernetes-admission-policies
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/webhook.py`**

```bash
mkdir -p lab
cat > lab/webhook.py <<'LABFILE'
import json
from http.server import BaseHTTPRequestHandler,HTTPServer
class Handler(BaseHTTPRequestHandler):
    def do_POST(self):
        obj=json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        body=json.dumps({'allowed':obj.get('cpu_limit',0)>0,'rule':'require-cpu-limit'}).encode()
        self.send_response(200); self.end_headers(); self.wfile.write(body)
    def log_message(self,*args): pass
class Server(HTTPServer):
    allow_reuse_address=True
Server(('127.0.0.1',18336),Handler).serve_forever()
LABFILE
```

**`lab/admit.py`**

```bash
mkdir -p lab
cat > lab/admit.py <<'LABFILE'
import json,sys,urllib.request,urllib.error
team,limit,policy=sys.argv[1:]; request={'team':team,'cpu_limit':int(limit)}
try:
    req=urllib.request.Request('http://127.0.0.1:18336',data=json.dumps(request).encode(),headers={'Content-Type':'application/json'})
    with urllib.request.urlopen(req,timeout=2) as response: decision=json.load(response)
except (urllib.error.URLError,TimeoutError):
    decision={'allowed':policy=='Ignore','reason':'webhook-unavailable','failure_policy':policy}
print(json.dumps(decision)); sys.exit(0 if decision['allowed'] else 2)
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Start the webhook and verify policy decisions

Keep this terminal for the process PID. Port 18336 is bound only on loopback.

```bash
python3 lab/webhook.py > evidence/webhook.log 2>&1 &
webhook_pid=$!
sleep 1
python3 lab/admit.py checkout 100 Fail | tee evidence/valid.json
if python3 lab/admit.py billing 0 Fail > evidence/invalid.json; then exit 1; fi
```

**Expected result:** The valid request passes; missing cpu_limit fails while the webhook is reachable.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Remove the webhook during an update

Kill the policy endpoint, then submit the same invalid update under both availability policies.

```bash
kill "$webhook_pid"
wait "$webhook_pid" || true
if python3 lab/admit.py billing 0 Fail > evidence/fail-closed.json; then exit 1; fi
python3 lab/admit.py billing 0 Ignore | tee evidence/fail-open.json
```

**Expected result:** Fail blocks on unavailability. Ignore admits the invalid object, demonstrating the enforcement gap.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Restore the controller and recheck the admitted object

A recovered webhook does not automatically fix objects admitted during the gap. Re-evaluate the invalid object explicitly.

```bash
python3 lab/webhook.py > evidence/recovered-webhook.log 2>&1 &
webhook_pid=$!
sleep 1
if python3 lab/admit.py billing 0 Fail > evidence/post-recovery-audit.json; then exit 1; fi
python3 lab/admit.py billing 100 Fail | tee evidence/repaired.json
kill "$webhook_pid"
wait "$webhook_pid" || true
```

**Expected result:** The audit finds the invalid configuration, and the repaired request passes. The background server is stopped at the end.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare Fail versus Ignore by resource criticality and controller recovery requirements. In Kubernetes inspect failurePolicy, timeoutSeconds, selectors, and admission-controller availability; policy audit/reconciliation must handle fail-open resources. Add scoped expiry-tested exceptions before permitting any bypass.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which an admission controller is unavailable during an update; apply the defined failure policy and demonstrate recovery and audited exceptions. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
