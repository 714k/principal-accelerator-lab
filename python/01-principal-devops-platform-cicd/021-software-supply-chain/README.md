# 021. Software supply chain

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 021
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/021-software-supply-chain/README.md).

## What to do

Design provenance, an SBOM, and artifact admission policies as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

An image signature proves who signed bytes; it does not prove dependency safety or trusted build provenance. You will sign an artifact with a real local RSA key, verify its bytes, and apply separate SBOM/provenance gates for two consumers. Vulnerability findings are fixed test data, not a live vulnerability scan.

## Tools and prerequisites

Python 3.11+ and OpenSSL 3.x. Run python3 --version and openssl version. [OpenSSL signature commands](https://docs.openssl.org/3.0/man1/openssl-dgst/).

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
cd python/01-principal-devops-platform-cicd/021-software-supply-chain
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
openssl version | tee evidence/openssl-version.txt
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/artifact.txt`**

```bash
mkdir -p lab
cat > lab/artifact.txt <<'LABFILE'
checkout-and-billing build r1
LABFILE
```

**`lab/sbom.json`**

```bash
mkdir -p lab
cat > lab/sbom.json <<'LABFILE'
{
  "packages": [
    {
      "name": "shared-parser",
      "version": "1.0",
      "critical": 1
    }
  ],
  "consumers": [
    "checkout",
    "billing"
  ]
}
LABFILE
```

**`lab/provenance.json`**

```bash
mkdir -p lab
cat > lab/provenance.json <<'LABFILE'
{
  "builder": "trusted-local-builder",
  "source": "revision-r1"
}
LABFILE
```

**`lab/gate.py`**

```bash
mkdir -p lab
cat > lab/gate.py <<'LABFILE'
import json,subprocess,sys
from pathlib import Path
signature=subprocess.run(['openssl','dgst','-sha256','-verify','lab/public.pem','-signature','lab/artifact.sig','lab/artifact.txt'],capture_output=True,text=True)
sbom=json.loads(Path('lab/sbom.json').read_text()); provenance=json.loads(Path('lab/provenance.json').read_text())
reasons=[]
if signature.returncode: reasons.append('signature-invalid')
if provenance.get('builder')!='trusted-local-builder': reasons.append('untrusted-builder')
if any(p['critical'] for p in sbom['packages']): reasons.append('critical-vulnerability')
print(json.dumps({'allowed':not reasons,'reasons':reasons,'affected':sbom['consumers']},indent=2))
sys.exit(bool(reasons))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Sign the exact artifact

The private key stays under lab/ and must never be committed. RSA signing is used here to keep the verification path inspectable with OpenSSL.

```bash
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out lab/private.pem
openssl pkey -in lab/private.pem -pubout -out lab/public.pem
openssl dgst -sha256 -sign lab/private.pem -out lab/artifact.sig lab/artifact.txt
openssl dgst -sha256 -verify lab/public.pem -signature lab/artifact.sig lab/artifact.txt | tee evidence/signature.txt
```

**Expected result:** OpenSSL prints Verified OK, even though the SBOM contains a critical finding.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Block a signed but vulnerable build

The policy gate runs signature and dependency checks independently.

```bash
if python3 lab/gate.py > evidence/blocked.json; then exit 1; fi
cat evidence/blocked.json
```

**Expected result:** critical-vulnerability blocks promotion and both affected consumers are listed.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Correct the dependency and reject later tampering

Change the fixed finding to represent a patched dependency, then prove a byte change invalidates the signature.

```bash
python3 - <<'PYCODE'
import json
from pathlib import Path
p=Path("lab/sbom.json"); x=json.loads(p.read_text()); x["packages"][0].update(version="1.1",critical=0); p.write_text(json.dumps(x))
PYCODE
python3 lab/gate.py | tee evidence/patched.json
printf "tampered\n" >> lab/artifact.txt
if python3 lab/gate.py > evidence/tampered.json; then exit 1; fi
```

**Expected result:** The patched policy fixture passes, then artifact tampering fails signature validation.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

The fixture SBOM/provenance is not cryptographically bound to the artifact; the guided lab exposes that gap deliberately. In a supply-chain implementation sign attestations whose subject is the artifact digest, use Syft/Trivy outputs, and verify builder identity with Cosign. Record the gap before accepting any real promotion.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a signed artifact contains a vulnerable dependency or has unknown provenance; block promotion and trace the component to affected deployments. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
