# 042. Certificate and PKI management

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 042
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/042-certificate-and-pki-management/README.md).

## What to do

Design automated certificate issuance, renewal, and revocation as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Billing pins an old intermediate CA. Checkout receives an overlapping trust bundle before the intermediate rotates. You will issue real local certificates with OpenSSL and prove that the old pin rejects the new chain while the overlap accepts it. No real CA, hostname, or system trust store is modified.

## Tools and prerequisites

OpenSSL 3.x and Bash; Python is used only for optional evidence processing. Verify openssl version. [OpenSSL verify](https://docs.openssl.org/3.0/man1/openssl-verification-options/).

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
cd python/01-principal-devops-platform-cicd/042-certificate-and-pki-management
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
openssl version | tee evidence/openssl-version.txt
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/intermediate.ext`**

```bash
mkdir -p lab
cat > lab/intermediate.ext <<'LABFILE'
basicConstraints=critical,CA:TRUE,pathlen:0
keyUsage=critical,keyCertSign,cRLSign
LABFILE
```

**`lab/leaf.ext`**

```bash
mkdir -p lab
cat > lab/leaf.ext <<'LABFILE'
basicConstraints=critical,CA:FALSE
keyUsage=critical,digitalSignature,keyEncipherment
extendedKeyUsage=serverAuth
subjectAltName=DNS:api.lab
LABFILE
```

**`lab/issue.sh`**

```bash
mkdir -p lab
cat > lab/issue.sh <<'LABFILE'
#!/usr/bin/env bash
set -euo pipefail
openssl req -x509 -newkey rsa:2048 -nodes -sha256 -days 2 -subj /CN=Lab-Root -keyout lab/root.key -out lab/root.pem
for version in old new; do
  openssl req -new -newkey rsa:2048 -nodes -subj "/CN=Lab-Intermediate-$version" -keyout "lab/$version.key" -out "lab/$version.csr"
  openssl x509 -req -in "lab/$version.csr" -CA lab/root.pem -CAkey lab/root.key -CAcreateserial -days 1 -sha256 -extfile lab/intermediate.ext -out "lab/$version.pem"
  openssl req -new -newkey rsa:2048 -nodes -subj /CN=api.lab -keyout "lab/leaf-$version.key" -out "lab/leaf-$version.csr"
  openssl x509 -req -in "lab/leaf-$version.csr" -CA "lab/$version.pem" -CAkey "lab/$version.key" -CAcreateserial -days 1 -sha256 -extfile lab/leaf.ext -out "lab/leaf-$version.pem"
done
cat lab/old.pem lab/new.pem > lab/overlap.pem
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Issue the two intermediate/leaf chains

Run the script using Bash. Keys are unencrypted disposable lab keys; keep them inside lab/ and never commit them.

```bash
bash lab/issue.sh > evidence/issuance.txt 2>&1
openssl verify -partial_chain -trusted lab/old.pem -verify_hostname api.lab lab/leaf-old.pem | tee evidence/baseline.txt
```

**Expected result:** The old leaf verifies against the old intermediate pin.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Rotate issuance before Billing updates trust

The root is unchanged, but this client deliberately trusts only the old intermediate. A root-trusting client may behave differently.

```bash
if openssl verify -partial_chain -trusted lab/old.pem -verify_hostname api.lab lab/leaf-new.pem > evidence/stale-pin.txt 2>&1; then exit 1; fi
openssl verify -partial_chain -trusted lab/overlap.pem -verify_hostname api.lab lab/leaf-new.pem | tee evidence/checkout-overlap.txt
```

**Expected result:** The stale pin fails; the overlapping bundle verifies the new leaf.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Migrate Billing and verify the coexistence window

The overlap must verify both issuance generations before the old pin is removed.

```bash
openssl verify -partial_chain -trusted lab/overlap.pem -verify_hostname api.lab lab/leaf-old.pem | tee evidence/old-during-overlap.txt
cp lab/overlap.pem lab/billing-trust.pem
openssl verify -partial_chain -trusted lab/billing-trust.pem -verify_hostname api.lab lab/leaf-new.pem | tee evidence/billing-migrated.txt
openssl x509 -in lab/leaf-new.pem -noout -issuer -dates -fingerprint -sha256 > evidence/new-certificate.txt
```

**Expected result:** Billing now verifies the new chain, and both old/new chains are accepted during overlap.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare intermediate pinning with root trust and short-lived leaves. This lab verifies chains and hostname, not live TLS reload, automated renewal, or revocation. OpenSSL verify does not automatically perform online revocation checks; build a CRL/OCSP or short-lifetime policy and test the actual client before claiming revocation enforcement.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which an intermediate certificate authority rotates and a consumer does not update its trust configuration; maintain the coexistence window and detect the lagging consumer. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
