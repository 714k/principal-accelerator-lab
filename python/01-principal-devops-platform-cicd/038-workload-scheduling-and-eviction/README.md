# 038. Workload scheduling and eviction

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 038
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/038-workload-scheduling-and-eviction/README.md).

## What to do

Design per-service priorities, reservations, and disruption budgets as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A critical service has two replicas and requires both during maintenance. You will reduce spare capacity, attempt a normal eviction-based drain, observe a PodDisruptionBudget block, then restore capacity and add a safe spare. PDBs constrain voluntary evictions; they do not stop node crashes or all workload-controller updates.

## Tools and prerequisites

Docker Engine/Desktop, kubectl, kind, and Bash; allocate at least 6 GiB to the container runtime. [Kubernetes disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/).

The shell examples use Bash. If your terminal uses another shell, run `bash` first. On Windows run them inside WSL2. Open a terminal at the repository root before step 1; do not run the commands from another exercise directory. Keep the repository documentation in English when recording your results.

If Python is missing on Ubuntu/WSL, install it once, then reopen the terminal:

```bash
sudo apt-get update
sudo apt-get install -y python3 python3-venv
```

Install [Docker Desktop](https://docs.docker.com/desktop/) or [Docker Engine on Ubuntu](https://docs.docker.com/engine/install/ubuntu/) before continuing. In Docker Desktop on Windows, enable **Settings → Resources → WSL Integration** for this distro and start Docker Desktop. `docker info` below must reach the server, not merely find the CLI.

Also install [kubectl](https://kubernetes.io/docs/tasks/tools/), [kind](https://kind.sigs.k8s.io/docs/user/quick-start/#installation), and, when the steps use it, [Helm](https://helm.sh/docs/intro/install/). On macOS with Homebrew use `brew install kubectl kind helm`. On Linux download the binaries for your architecture from those installation pages, make them executable, and place them in a directory on `PATH`. The dedicated cluster name in the commands is part of this lab; keep all `--context` arguments.

## Guided lab

### 1. Create the workspace and check tools

Run this block once **from the repository root**. Every later command runs from the resulting exercise directory. `lab/` contains the inputs and prototype; `evidence/` contains observed outputs. For a fresh rerun, move an existing `lab/` aside first; several examples deliberately keep state between commands.

```bash
cd python/01-principal-devops-platform-cicd/038-workload-scheduling-and-eviction
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
docker info > evidence/docker-info.txt
kubectl version --client > evidence/kubectl-version.txt
kind version > evidence/kind-version.txt
```

Expected: all checks succeed. If a command is missing or its service is unavailable, finish the corresponding installation before running the lab. No files below are assumed to exist in the repository: the next step creates them.

### 2. Create the inputs and implementation

Copy each whole block, including its `cat` line and final `LABFILE` delimiter, into the terminal. Alternatively create the named file in your editor and paste only the content between those lines. The single-quoted delimiter keeps JSON strings and Python code literal. Paths are relative to this exercise directory.

**`lab/cluster.yaml`**

```bash
mkdir -p lab
cat > lab/cluster.yaml <<'LABFILE'
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes:
- role: control-plane
- role: worker
- role: worker
- role: worker
LABFILE
```

**`lab/workloads.yaml`**

```bash
mkdir -p lab
cat > lab/workloads.yaml <<'LABFILE'
apiVersion: v1
kind: Namespace
metadata:
  name: team-a
  labels:
    owner: team-a
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
  namespace: team-a
spec:
  strategy:
    type: RollingUpdate
    rollingUpdate: {maxSurge: 0, maxUnavailable: 1}
  replicas: 2
  selector:
    matchLabels: {app: web}
  template:
    metadata:
      labels: {app: web}
    spec:
      affinity:
        podAntiAffinity:
          requiredDuringSchedulingIgnoredDuringExecution:
          - labelSelector:
              matchLabels: {app: web}
            topologyKey: kubernetes.io/hostname
      containers:
      - name: web
        image: nginx:stable-alpine
        ports:
        - containerPort: 80
        resources:
          requests: {cpu: 50m, memory: 32Mi}
          limits: {cpu: 200m, memory: 128Mi}
        readinessProbe:
          httpGet: {path: /, port: 80}
---
apiVersion: v1
kind: Service
metadata:
  name: web
  namespace: team-a
spec:
  selector: {app: web}
  ports:
  - port: 80
    targetPort: 80
---
apiVersion: v1
kind: Namespace
metadata:
  name: team-b
  labels:
    owner: team-b
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
  namespace: team-b
spec:
  replicas: 1
  selector:
    matchLabels: {app: web}
  template:
    metadata:
      labels: {app: web}
    spec:
      containers:
      - name: web
        image: nginx:stable-alpine
        ports:
        - containerPort: 80
        resources:
          requests: {cpu: 50m, memory: 32Mi}
          limits: {cpu: 200m, memory: 128Mi}
        readinessProbe:
          httpGet: {path: /, port: 80}
---
apiVersion: v1
kind: Service
metadata:
  name: web
  namespace: team-b
spec:
  selector: {app: web}
  ports:
  - port: 80
    targetPort: 80
LABFILE
```

**`lab/pdb.yaml`**

```bash
mkdir -p lab
cat > lab/pdb.yaml <<'LABFILE'
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata: {name: critical, namespace: team-a}
spec:
  minAvailable: 2
  selector:
    matchLabels: {app: web}
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Create replicas with a strict maintenance budget

Separate same-service pods across workers and inspect their actual placement before choosing a drain target.

```bash
kind create cluster --name principal-038 --config lab/cluster.yaml
kubectl --context kind-principal-038 apply -f lab/workloads.yaml
kubectl --context kind-principal-038 apply -f lab/pdb.yaml
kubectl --context kind-principal-038 -n team-a rollout status deployment/web --timeout=180s
kubectl --context kind-principal-038 -n team-a get pods -o wide | tee evidence/baseline.txt
```

**Expected result:** Two critical replicas are Ready on distinct workers; minAvailable is two.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Select an occupied node and attempt maintenance

The node variable is derived from an actual critical pod. Draining cordons it and uses the eviction API; do not add --disable-eviction.

```bash
drain_node=$(kubectl --context kind-principal-038 -n team-a get pods -l app=web -o jsonpath='{.items[0].spec.nodeName}')
printf "%s\n" "$drain_node" > evidence/drain-node.txt
if kubectl --context kind-principal-038 drain "$drain_node" --ignore-daemonsets --timeout=20s > evidence/blocked-drain.txt 2>&1; then exit 1; fi
kubectl --context kind-principal-038 -n team-a get pdb | tee evidence/budget.txt
```

**Expected result:** Drain times out because evicting any critical pod would reduce availability below two.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Restore scheduling capacity and create a spare

The target remains cordoned. A third replica can use the remaining unused worker, then draining the target is safe.

```bash
kubectl --context kind-principal-038 -n team-a scale deployment/web --replicas=3
kubectl --context kind-principal-038 -n team-a rollout status deployment/web --timeout=180s
kubectl --context kind-principal-038 drain "$drain_node" --ignore-daemonsets --timeout=120s | tee evidence/completed-drain.txt
kubectl --context kind-principal-038 -n team-a get pods -o wide | tee evidence/after-drain.txt
kubectl --context kind-principal-038 uncordon "$drain_node"
kubectl --context kind-principal-038 -n team-a rollout status deployment/web --timeout=180s
```

**Expected result:** Drain succeeds only after a spare is Ready. Two critical replicas stay available while the third waits for the target to return to scheduling.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare adding spare capacity with weakening the budget. Record critical/Billing user probes during drain; Ready pod counts alone are not a request SLO. Add PriorityClass and resource reservations only with a measured contention case. Cleanup: kind delete cluster --name principal-038.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.
- **Pods remain Pending or a rollout times out:** inspect `kubectl --context kind-principal-038 get pods -A -o wide` and `kubectl --context kind-principal-038 get events -A --sort-by=.metadata.creationTimestamp`. Distinguish insufficient capacity, image pulls, policy enforcement, and the deliberately injected failure.

## Verification

In a reproducible environment, simulate a situation in which a capacity reduction coincides with node maintenance; preserve critical workloads and verify that evictions respect the budget. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
