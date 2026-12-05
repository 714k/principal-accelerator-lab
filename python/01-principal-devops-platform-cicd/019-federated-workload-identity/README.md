# 019. Federated workload identity

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 019
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/019-federated-workload-identity/README.md).

## What to do

Design contracts for ephemeral identity between services and providers as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout calls an API using a short-lived signed token; Billing API must reject a token intended only for Checkout API. You will validate real HMAC signatures, issuer, audience, and expiry using the standard library. This is an educational symmetric-key issuer, not cloud workload federation or a recommended production JWT implementation.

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
cd python/01-principal-devops-platform-cicd/019-federated-workload-identity
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/tokens.py`**

```bash
mkdir -p lab
cat > lab/tokens.py <<'LABFILE'
import base64,hashlib,hmac,json,sys
KEY=b'local-lab-issuer-key'
def encode(x): return base64.urlsafe_b64encode(x).decode().rstrip('=')
def issue(aud,exp):
    header=encode(json.dumps({'alg':'HS256','typ':'JWT'},separators=(',',':')).encode())
    payload=encode(json.dumps({'iss':'lab-issuer','sub':'checkout','aud':aud,'exp':exp},separators=(',',':')).encode())
    body=header+'.'+payload
    return body+'.'+encode(hmac.new(KEY,body.encode(),hashlib.sha256).digest())
def verify(token,aud,clock):
    head,payload,signature=token.split('.')
    def decode(x): return json.loads(base64.urlsafe_b64decode(x+'='*(-len(x)%4)))
    assert decode(head)=={'alg':'HS256','typ':'JWT'}, 'unsupported header'
    expected=encode(hmac.new(KEY,(head+'.'+payload).encode(),hashlib.sha256).digest())
    assert hmac.compare_digest(signature,expected), 'invalid signature'
    claims=decode(payload)
    assert claims['iss']=='lab-issuer', 'wrong issuer'
    assert claims['aud']==aud, 'wrong audience'
    assert clock<claims['exp'], 'expired token'
    return claims
mode=sys.argv[1]; token=issue('checkout-api',120)
try:
    if mode=='renew': token=issue('checkout-api',160)
    claims=verify(token,'billing-api' if mode=='audience' else 'checkout-api',130 if mode in ['expired','renew'] else 110)
    print(json.dumps({'allowed':True,'claims':claims}))
except AssertionError as error:
    print(json.dumps({'allowed':False,'reason':str(error)})); sys.exit(2)
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Verify a correctly scoped token

The issuer creates a token expiring at synthetic time 120; the verifier evaluates it at 110.

```bash
python3 lab/tokens.py healthy | tee evidence/healthy.json
```

**Expected result:** The intended audience accepts it and records redacted claims, not the raw token.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Reject wrong audience and expiry

A valid signature alone is insufficient authorization.

```bash
if python3 lab/tokens.py audience > evidence/wrong-audience.json; then exit 1; fi
if python3 lab/tokens.py expired > evidence/expired.json; then exit 1; fi
```

**Expected result:** The two cases fail with distinct wrong audience and expired token reasons.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Renew before the next authenticated operation

The renewed token expires at 160 and succeeds at 130; an expired token is not extended in place.

```bash
python3 lab/tokens.py renew | tee evidence/renewal.json
```

**Expected result:** The operation succeeds with a new signed token and unchanged workload subject.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare a local OIDC provider with a cloud token exchange. In production use a maintained verifier, asymmetric keys/JWKS rotation, exact issuer/audience policy, and authenticated workload identity. The synthetic clock verifies expiry logic but does not measure provider availability or uninterrupted in-flight streaming operations.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a token expires during an operation and another is reused outside its intended audience; renew without interruption and reject tokens with the wrong audience. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
