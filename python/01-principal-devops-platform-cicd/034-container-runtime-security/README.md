# 034. Container runtime security

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 034
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/034-container-runtime-security/README.md).

## What to do

Design permission, filesystem, and runtime isolation profiles as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A container should write temporary files but must not alter its root filesystem or change file ownership to root. You will apply a real Docker runtime profile to Checkout and Billing and execute allowed and denied operations. This tests Linux container controls without needing Kubernetes.

## Tools and prerequisites

Docker Engine/Desktop with Linux containers and Bash. [Docker runtime security options](https://docs.docker.com/reference/cli/docker/container/run/). Run docker info and record the server version before starting.

The shell examples use Bash. If your terminal uses another shell, run `bash` first. On Windows run them inside WSL2. Open a terminal at the repository root before step 1; do not run the commands from another exercise directory. Keep the repository documentation in English when recording your results.

If Python is missing on Ubuntu/WSL, install it once, then reopen the terminal:

```bash
sudo apt-get update
sudo apt-get install -y python3 python3-venv
```

Install [Docker Desktop](https://docs.docker.com/desktop/) or [Docker Engine on Ubuntu](https://docs.docker.com/engine/install/ubuntu/) before continuing. In Docker Desktop on Windows, enable **Settings → Resources → WSL Integration** for this distro and start Docker Desktop. `docker info` below must reach the server, not merely find the CLI.

## Guided lab

### 1. Create the workspace and check tools

Run this block once **from the repository root**. Every later command runs from the resulting exercise directory. `lab/` contains the inputs and prototype; `evidence/` contains observed outputs. For a fresh rerun, move an existing `lab/` aside first; several examples deliberately keep state between commands.

```bash
cd python/01-principal-devops-platform-cicd/034-container-runtime-security
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
docker info > evidence/docker-info.txt
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/profile.txt`**

```bash
mkdir -p lab
cat > lab/profile.txt <<'LABFILE'
user=65532:65532
read_only=true
capabilities=none
no_new_privileges=true
writable=/tmp only
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Verify legitimate operations for both consumers

An explicitly writable tmpfs is the only scratch path. The unprivileged UID and dropped capabilities are part of every invocation.

```bash
for service in checkout billing; do
  docker run --rm --user 65532:65532 --read-only --cap-drop ALL --security-opt no-new-privileges --tmpfs /tmp:rw,mode=1777 alpine:3.21 sh -c 'id; echo ok > /tmp/probe; cat /tmp/probe' > "evidence/$service.txt"
done
```

**Expected result:** Both containers report UID 65532 and successfully write/read /tmp/probe.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Reject a root-filesystem write

Do not add a writable bind mount to bypass the result.

```bash
if docker run --rm --user 65532:65532 --read-only --cap-drop ALL --security-opt no-new-privileges alpine:3.21 sh -c 'echo forbidden > /protected' > evidence/root-write.txt 2>&1; then exit 1; fi
```

**Expected result:** The write fails with permission denied or read-only filesystem.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Reject an ownership escalation and retest allowed work

The container can create a temporary file but cannot transfer it to UID 0 without the required privilege.

```bash
if docker run --rm --user 65532:65532 --read-only --cap-drop ALL --security-opt no-new-privileges --tmpfs /tmp:rw,mode=1777 alpine:3.21 sh -c 'touch /tmp/probe; chown 0:0 /tmp/probe' > evidence/chown-denied.txt 2>&1; then exit 1; fi
docker run --rm --user 65532:65532 --read-only --cap-drop ALL --security-opt no-new-privileges --tmpfs /tmp:rw,mode=1777 alpine:3.21 sh -c 'echo recovered > /tmp/probe; cat /tmp/probe' | tee evidence/allowed-after-denials.txt
```

**Expected result:** Ownership change fails while the legitimate temporary-file operation still works.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare container hardening with VM isolation. A failed chown tests a capability boundary, not every kernel escape. Translate the same profile to Kubernetes runAsNonRoot, readOnlyRootFilesystem, capabilities.drop, allowPrivilegeEscalation, and seccompProfile; test admission rejection separately from runtime denials.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which a container tries to escalate privileges or write to a protected path; block both actions and record evidence without affecting authorized workloads. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
