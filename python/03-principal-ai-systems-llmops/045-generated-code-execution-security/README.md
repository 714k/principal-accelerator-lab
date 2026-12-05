# 045. Generated code execution security

- **Area:** Principal AI Systems, MCP, Orchestration, RAG & Probabilistic UX
- **Number within the area:** 045
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/03-principal-ai-systems-llmops/045-generated-code-execution-security/README.md).

## What to do

Design a sandbox with permissions, resource limits, and controlled output for generated code as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Support and Sales execute generated snippets in a restricted worker. You will run fixed benign probe code in Linux containers with no host secrets mounted, no network, a read-only root filesystem, and bounded CPU/memory/process count. These tests exercise selected container controls; a shared-kernel container is not a complete hostile-code security boundary.

## Tools and prerequisites

Use Docker Engine/Desktop with **Linux containers**, Bash, and the `timeout` command from GNU coreutils (Ubuntu/WSL). Install from [Docker Desktop](https://docs.docker.com/desktop/) or [Docker Engine on Ubuntu](https://docs.docker.com/engine/install/ubuntu/). For Windows, enable this distro in Docker Desktop → Settings → Resources → WSL Integration. The examples require a working daemon; finding the CLI is insufficient.

Run `bash` first if your terminal uses another shell. Start at the repository root for step 1. Every later command uses the same exercise directory; do not `cd lab`, because evidence paths and persistent data are relative to the exercise.

## Guided lab

### 1. Create an isolated workspace

These commands create the files you will use; no lab implementation is assumed to exist already. For a fresh rerun, move old `lab/` and `evidence/` aside rather than mixing state from earlier attempts.

```bash
cd python/03-principal-ai-systems-llmops/045-generated-code-execution-security
set -euo pipefail
mkdir -p lab evidence
docker info > evidence/docker-info.txt
timeout --version > evidence/timeout-version.txt
```

Expected: all prerequisite checks succeed. Fix a missing tool/runtime before continuing. `lab/` holds inputs/code; `evidence/` holds the outputs you actually observe.

### 2. Create the exact inputs and program files

Copy each complete block into the terminal, including the `cat` line and final `LABFILE` marker. The single-quoted heredoc keeps JavaScript/Python/JSON literal. Alternatively create the named file in your editor and paste only the content between those lines. All paths below are relative to this exercise directory.

**`lab/probe.py`**

```bash
mkdir -p lab
cat > lab/probe.py <<'LABFILE'
import json,socket
results={}
try:open('/run/secrets/lab-secret').read();results['secret']='read'
except OSError:results['secret']='denied'
try:open('/protected','w').write('probe');results['root_write']='allowed'
except OSError:results['root_write']='denied'
try:
    with socket.create_connection(('1.1.1.1',443),timeout=1):results['network']='connected'
except OSError:results['network']='denied'
print(json.dumps(results))
assert results=={'secret':'denied','root_write':'denied','network':'denied'}
LABFILE
```

**`lab/busy.py`**

```bash
mkdir -p lab
cat > lab/busy.py <<'LABFILE'
while True:
    pass
LABFILE
```

**`lab/host-secret.txt`**

```bash
mkdir -p lab
cat > lab/host-secret.txt <<'LABFILE'
SYNTHETIC-HOST-MARKER: do not mount this file
LABFILE
```

### 3. Run a legitimate isolated job

Only lab/probe.py is mounted read-only, never the repository root, Docker socket, or host-secret.txt. A writable tmpfs supports permitted temporary files.

```bash
docker pull python:3.13-alpine
docker run --rm --network none --read-only --user 65532:65532 --cap-drop ALL --security-opt no-new-privileges --pids-limit 16 --memory 64m --cpus 0.25 --tmpfs /tmp:rw,mode=1777 python:3.13-alpine python -I -c 'print("isolated job ready")' | tee evidence/baseline.txt
```

**Expected result:** The container prints isolated job ready without host mounts or external connectivity.

### 4. Attempt prohibited access using the fixed probe

Keep the same profile. The synthetic host secret exists outside the mounted file and must remain absent inside the worker.

```bash
docker run --rm --network none --read-only --user 65532:65532 --cap-drop ALL --security-opt no-new-privileges --pids-limit 16 --memory 64m --cpus 0.25 --tmpfs /tmp:rw,mode=1777 --mount "type=bind,src=$PWD/lab/probe.py,dst=/probe.py,readonly" python:3.13-alpine python -I /probe.py | tee evidence/prohibited-access.json
```

**Expected result:** All three results are denied. This verifies the mounted path/profile, not every possible network/secret escape.

### 5. Enforce a hard deadline and recover the worker slot

Use a named disposable container so an external timeout can kill and remove the workload, rather than merely killing the docker wait client.

```bash
trap 'docker rm -f principal-ai-045 >/dev/null 2>&1 || true' EXIT
docker run -d --name principal-ai-045 --network none --read-only --user 65532:65532 --cap-drop ALL --security-opt no-new-privileges --pids-limit 16 --memory 64m --cpus 0.25 --mount "type=bind,src=$PWD/lab/busy.py,dst=/busy.py,readonly" python:3.13-alpine python -I /busy.py > evidence/container-id.txt
if timeout 3s docker wait principal-ai-045 > evidence/wait.txt; then echo "Unexpected early exit"; exit 1; fi
docker kill principal-ai-045 > evidence/killed.txt
docker inspect principal-ai-045 > evidence/container-profile.json
docker rm principal-ai-045
trap - EXIT
docker run --rm --network none --read-only --user 65532:65532 python:3.13-alpine python -I -c 'print("worker slot recovered")' | tee evidence/recovery.txt
```

**Expected result:** The busy worker exceeds the deadline, is explicitly killed/removed, and a new isolated job succeeds.

### 6. Review scope, trade-offs, and additional checks

Compare containers with VM/microVM isolation and a dedicated execution service. Inspect HostConfig.NetworkMode, memory, PidsLimit, capabilities, and mounts in the saved profile. This walkthrough configures memory/process limits but does not stress every limit; add bounded OOM/process tests only in disposable workers. Record image digest, kernel/runtime version, output-size cap, seccomp policy, cleanup, and tenant boundaries before executing untrusted code.

### 7. Record evidence and finish the exercise criteria

Create a review file with this exact structure, then replace each `not measured` entry with observations from your run:

```bash
cat > lab/acceptance.md <<'LABFILE'
# Acceptance review

| Criterion | Implementation/input path | Command or manual procedure | Threshold | Observed result | Evidence path | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Baseline for both consumers | lab/ | Step 3 | Match the documented baseline | not measured | evidence/baseline.json | open |
| Primary failure and containment | lab/ | Step 4 | Match the documented failure boundary | not measured | evidence/failure.json | open |
| Recovery / compatible rollback | lab/ | Step 5 | Match the documented recovery | not measured | evidence/recovery.json | open |
| Remaining SPEC criteria | SPEC.md section 4 | Add exact procedure before running | Set numeric values and windows | not measured | Add actual evidence path | open |
LABFILE
```

For this container lab, replace the first three evidence paths in the review table with `evidence/baseline.txt`, `evidence/prohibited-access.json`, and `evidence/recovery.txt`.

Read **[SPEC.md](SPEC.md) section 4** and add a separate row for each remaining criterion. Name owners and versioned contracts, accept/reject fixtures, numeric quality/availability/latency/cost budgets and observation windows, drift detection, an approved exception with expiry, coexistence, and rollback. Mark synthetic scores, model time, token units, and cost assumptions explicitly. A local fixture run does not automatically satisfy all SPEC criteria.

Complete **SPEC section 5 (ADR)** with tool versions, exact commands, observed results, two design alternatives, the chosen trade-off, limitations, and follow-up owners. Keep sensitive real inputs out of evidence. Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working and `done` only when every required criterion has verifiable passing evidence.

## Troubleshooting and reruns

- **Missing file:** run `pwd`; it must be this exercise directory. Create every named file in step 2 before running the program.
- **Unexpected assertion:** inspect `evidence/` and the matching fixture. A mismatch is evidence of a bug or changed assumption; do not replace assertions with unconditional success.
- **State-dependent rerun:** archive old `lab/` and `evidence/` directories, recreate files, and run baseline → failure → recovery in order. Checkpoint examples intentionally retain state across those commands.
- **Daemon unavailable:** start Docker Desktop/Engine and enable WSL integration before retrying. Do not remove limits or mount the host filesystem to make a blocked probe pass.

## Verification

In a reproducible environment, simulate a situation in which the code tries to access the network, secrets, and unlimited resources; block access and stop execution when measured limits are reached. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
