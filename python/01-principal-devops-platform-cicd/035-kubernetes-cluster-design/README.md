# 035. Kubernetes cluster design

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 035
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/035-kubernetes-cluster-design/README.md).

## What to do

Design a cluster topology and boundaries based on isolation, capacity, and operations as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout and Billing need replicas on distinct workers so a worker loss during deployment cannot remove an entire service. You will build a three-worker kind cluster, enforce per-service anti-affinity, restart both deployments, and stop one worker container. Local workers share one host, so they are not independent availability zones.

## Tools and prerequisites

Docker Engine/Desktop, kubectl, kind, Bash, and at least 6 GiB of free runtime memory. The cluster starts four node containers. [kind configuration](https://kind.sigs.k8s.io/docs/user/configuration/).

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
cd python/01-principal-devops-platform-cicd/035-kubernetes-cluster-design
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
  replicas: 3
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
  strategy:
    type: RollingUpdate
    rollingUpdate: {maxSurge: 0, maxUnavailable: 1}
  replicas: 3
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
  namespace: team-b
spec:
  selector: {app: web}
  ports:
  - port: 80
    targetPort: 80
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Create the cluster and spread replicas

The anti-affinity rule prevents two replicas of the same app in one namespace from using the same node.

```bash
kind create cluster --name principal-035 --config lab/cluster.yaml
kubectl --context kind-principal-035 apply -f lab/workloads.yaml
kubectl --context kind-principal-035 -n team-a rollout status deployment/web --timeout=180s
kubectl --context kind-principal-035 -n team-b rollout status deployment/web --timeout=180s
kubectl --context kind-principal-035 get pods -A -o wide | tee evidence/baseline-placement.txt
```

**Expected result:** Each service has three Ready replicas on three distinct workers.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Overlap deployment work and a node loss

Start both rollouts before stopping the worker. Do not delete the cluster or a host interface.

```bash
kubectl --context kind-principal-035 -n team-a rollout restart deployment/web
kubectl --context kind-principal-035 -n team-b rollout restart deployment/web
docker stop principal-035-worker
kubectl --context kind-principal-035 get nodes | tee evidence/node-loss.txt
kubectl --context kind-principal-035 get pods -A -o wide | tee evidence/during-failure.txt
```

**Expected result:** After node-heartbeat detection, one worker becomes NotReady. The other two workers retain critical replicas; full rescheduling may wait for eviction timers and spare capacity.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Restore capacity and inspect convergence

Anti-affinity deliberately prevents packing three replicas into only two workers. Restoring the worker is the recovery action.

```bash
docker start principal-035-worker
kubectl --context kind-principal-035 wait --for=condition=Ready node/principal-035-worker --timeout=180s
kubectl --context kind-principal-035 -n team-a rollout status deployment/web --timeout=420s
kubectl --context kind-principal-035 -n team-b rollout status deployment/web --timeout=420s
kubectl --context kind-principal-035 get pods -A -o wide | tee evidence/recovered-placement.txt
```

**Expected result:** Both deployments converge and replicas are again distributed across three workers.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare strict anti-affinity with topologySpreadConstraints under scarce capacity. Pod placement snapshots are not request-availability evidence: add a continuous service probe and record errors before claiming an SLO. Cleanup: kind delete cluster --name principal-035.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.
- **Pods remain Pending or a rollout times out:** inspect `kubectl --context kind-principal-035 get pods -A -o wide` and `kubectl --context kind-principal-035 get events -A --sort-by=.metadata.creationTimestamp`. Distinguish insufficient capacity, image pulls, policy enforcement, and the deliberately injected failure.

## Verification

In a reproducible environment, simulate a situation in which a node failure coincides with a deployment involving multiple teams; keep critical replicas available and demonstrate distribution and recovery. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
