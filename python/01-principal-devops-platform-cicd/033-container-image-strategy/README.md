# 033. Container image strategy

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 033
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/033-container-image-strategy/README.md).

## What to do

Design standards for minimal images, patching, and provenance as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Two services share one base-image standard. You will build non-root runtime images, record the exact base digest, inventory both consumers, and trigger coordinated rebuilds after a base-policy change. A fixed vulnerability report makes affected-consumer selection reproducible; it is not a claim that a public image is currently vulnerable.

## Tools and prerequisites

Python 3.11+, Docker Engine/Desktop, and Bash. [Docker multi-stage builds](https://docs.docker.com/build/building/multi-stage/). Verify docker info and docker buildx version before starting.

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
cd python/01-principal-devops-platform-cicd/033-container-image-strategy
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
docker info > evidence/docker-info.txt
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/app.py`**

```bash
mkdir -p lab
cat > lab/app.py <<'LABFILE'
import os
print('service='+os.environ.get('SERVICE','unknown')+' uid='+str(os.getuid()))
LABFILE
```

**`lab/Dockerfile`**

```bash
mkdir -p lab
cat > lab/Dockerfile <<'LABFILE'
ARG BASE
FROM ${BASE} AS build
WORKDIR /app
COPY app.py .
RUN python -m py_compile app.py
FROM ${BASE}
WORKDIR /app
COPY --from=build /app/app.py .
USER 65532:65532
CMD ["python", "app.py"]
LABFILE
```

**`lab/inventory.json`**

```bash
mkdir -p lab
cat > lab/inventory.json <<'LABFILE'
{
  "checkout": {
    "base_policy": "base-v1"
  },
  "billing": {
    "base_policy": "base-v1"
  }
}
LABFILE
```

**`lab/affected.py`**

```bash
mkdir -p lab
cat > lab/affected.py <<'LABFILE'
import json
from pathlib import Path
x=json.loads(Path('lab/inventory.json').read_text())
print(json.dumps({'fixture_rejected_base':'base-v1','rebuild':[name for name,item in x.items() if item['base_policy']=='base-v1']},indent=2))
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Resolve and record the base digest

Pulling a tag is only the starting point; the builds use its resolved immutable reference. Keep this terminal so base_ref remains defined.

```bash
docker pull python:3.13-alpine
base_ref=$(docker image inspect python:3.13-alpine --format '{{index .RepoDigests 0}}')
printf "%s\n" "$base_ref" > evidence/base-digest.txt
docker build --build-arg "BASE=$base_ref" -f lab/Dockerfile -t principal-033-checkout:r1 lab
docker build --build-arg "BASE=$base_ref" -f lab/Dockerfile -t principal-033-billing:r1 lab
```

**Expected result:** Both builds start from the recorded same base digest, not a tag resolved independently for each build.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Verify the runtime profile and affected consumers

The app reports its actual UID; inventory selection is driven by the fixed base-policy fixture.

```bash
docker run --rm -e SERVICE=checkout principal-033-checkout:r1 | tee evidence/checkout.txt
docker run --rm -e SERVICE=billing principal-033-billing:r1 | tee evidence/billing.txt
python3 lab/affected.py | tee evidence/affected.json
```

**Expected result:** Both processes report UID 65532 and both consumers are selected for a base-v1 rebuild.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Rehearse rebuild and rollback tags

Use the already verified digest for a rebuild drill. For an actual patch, substitute an approved patched base digest and rerun compatibility/scanning before promotion.

```bash
docker build --build-arg "BASE=$base_ref" -f lab/Dockerfile -t principal-033-checkout:r2 lab
docker run --rm -e SERVICE=checkout principal-033-checkout:r2 | tee evidence/rebuilt.txt
docker run --rm -e SERVICE=checkout principal-033-checkout:r1 | tee evidence/rollback.txt
```

**Expected result:** Both revisions run; r1 remains available as the prior tested lab image. Rebuilding the same digest is a drill, not a vulnerability fix.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare the size/startup of this image with a runtime containing unnecessary build tools. Run Syft/Trivy on the recorded digests for real findings and bind base digest to each build provenance. Cleanup only the four principal-033 image tags with docker image rm; do not prune unrelated images.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.

## Verification

In a reproducible environment, simulate a situation in which several teams use a vulnerable base image; identify consumers, rebuild, and promote verified images with rollback support. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
