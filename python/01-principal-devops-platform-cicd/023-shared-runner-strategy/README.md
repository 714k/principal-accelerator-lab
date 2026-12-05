# 023. Shared runner strategy

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 023
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/023-shared-runner-strategy/README.md).

## What to do

Design isolation, quotas, and cleanup for runners shared by multiple teams as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Untrusted Checkout CI jobs must not see Billing workspaces or occupy every worker. You will use disposable unprivileged containers with separate mounts to test workspace access and cleanup. A JSON schedule then documents a two-slot fair allocation; it is a model of dispatch, not a complete CI runner.

## Tools and prerequisites

Python 3.11+, Docker Engine/Desktop, and Bash. docker info must succeed before running the examples. [Docker bind mounts](https://docs.docker.com/engine/storage/bind-mounts/).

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
cd python/01-principal-devops-platform-cicd/023-shared-runner-strategy
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
docker info > evidence/docker-info.txt
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/team-a/marker.txt`**

```bash
mkdir -p lab/team-a
cat > lab/team-a/marker.txt <<'LABFILE'
checkout-only-marker
LABFILE
```

**`lab/team-b/marker.txt`**

```bash
mkdir -p lab/team-b
cat > lab/team-b/marker.txt <<'LABFILE'
billing-only-marker
LABFILE
```

**`lab/fairness.py`**

```bash
mkdir -p lab
cat > lab/fairness.py <<'LABFILE'
import collections,json
queues={'checkout':collections.deque(['a1','a2','a3','a4']), 'billing':collections.deque(['b1','b2'])}
slots=[]
while any(queues.values()):
    wave=[]
    for team,queue in queues.items():
        if queue: wave.append({'team':team,'job':queue.popleft()})
    slots.append(wave)
print(json.dumps({'max_concurrent':2,'waves':slots},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Verify separate worker mounts

Run from this exercise directory. Each worker receives only its own read-only workspace; no Docker socket or host root is mounted.

```bash
chmod 755 lab/team-a lab/team-b
chmod 644 lab/team-a/marker.txt lab/team-b/marker.txt
docker run --rm --user 65534:65534 --read-only --cap-drop ALL --security-opt no-new-privileges --mount "type=bind,src=$PWD/lab/team-a,dst=/workspace,readonly" alpine:3.21 cat /workspace/marker.txt | tee evidence/team-a.txt
docker run --rm --user 65534:65534 --read-only --cap-drop ALL --security-opt no-new-privileges --mount "type=bind,src=$PWD/lab/team-b,dst=/workspace,readonly" alpine:3.21 cat /workspace/marker.txt | tee evidence/team-b.txt
```

**Expected result:** Each job sees only its own marker. The chosen image tag is a lab input; record the resolved image digest.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Attempt cross-job access and writable residue

The path for the other job is deliberately not mounted. A separate tmpfs is created per container and discarded on exit.

```bash
if docker run --rm --user 65534:65534 --read-only --cap-drop ALL --mount "type=bind,src=$PWD/lab/team-a,dst=/workspace,readonly" alpine:3.21 cat /team-b/marker.txt > evidence/denied.txt 2>&1; then exit 1; fi
docker run --rm --read-only --tmpfs /work alpine:3.21 sh -c "echo residue > /work/marker"
docker run --rm --read-only --tmpfs /work alpine:3.21 sh -c "test ! -e /work/marker"
```

**Expected result:** Cross-job read fails; a new job cannot see the previous job tmpfs marker.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Inspect fair scheduling under a bounded flood

Use four queued Checkout jobs and two Billing jobs to inspect per-wave fairness.

```bash
python3 lab/fairness.py | tee evidence/schedule.json
docker image inspect alpine:3.21 --format '{{json .RepoDigests}}' > evidence/image-digest.json
```

**Expected result:** Billing appears in the first two waves despite Checkout having twice as many queued jobs.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare shared-kernel containers with VM-isolated workers for hostile jobs. The schedule is not enforcement: wire the two-slot policy into the real dispatcher and measure queue delay under unequal job durations. Docker --rm removes containers but does not by itself erase external caches or revoke issued credentials.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which an untrusted job tries to read another job's data and monopolizes capacity; prevent cross-job access and demonstrate fair allocation and cleanup between jobs. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
