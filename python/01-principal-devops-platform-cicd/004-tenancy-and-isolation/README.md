# 004. Tenancy and isolation model

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 004
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/004-tenancy-and-isolation/README.md).

## What to do

Design identity, network, compute, and cost boundaries per tenant as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout and Billing share Kubernetes but must not share privileges or resource capacity. You will create two namespaces, a pod quota, namespace-scoped RBAC, and an enforced ingress policy. A quota protects the number of pods; Cilium enforces network denial. Namespace names by themselves provide neither control.

## Tools and prerequisites

Docker Engine/Desktop with a working daemon, kubectl, kind, and Helm. Install from the linked vendor instructions below, then verify docker info, kubectl version --client, kind version, and helm version. Allocate at least 4 GiB to the container runtime. [Cilium on kind](https://docs.cilium.io/en/stable/installation/kind/).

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
cd python/01-principal-devops-platform-cicd/004-tenancy-and-isolation
set -euo pipefail
mkdir -p lab evidence
python3 --version | tee evidence/python-version.txt
python3 -c 'import sys; assert sys.version_info >= (3, 11), "Python 3.11+ required"'
docker info > evidence/docker-info.txt
kubectl version --client > evidence/kubectl-version.txt
kind version > evidence/kind-version.txt
helm version > evidence/helm-version.txt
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
networking:
  disableDefaultCNI: true
nodes:
- role: control-plane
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

**`lab/controls.yaml`**

```bash
mkdir -p lab
cat > lab/controls.yaml <<'LABFILE'
apiVersion: v1
kind: ResourceQuota
metadata: {name: tenant-quota, namespace: team-a}
spec:
  hard: {pods: "4"}
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata: {name: reader, namespace: team-a}
rules:
- apiGroups: [""]
  resources: [pods]
  verbs: [get, list]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata: {name: reader, namespace: team-a}
subjects:
- kind: ServiceAccount
  name: default
  namespace: team-a
roleRef: {kind: Role, name: reader, apiGroup: rbac.authorization.k8s.io}
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: {name: same-tenant-only, namespace: team-b}
spec:
  podSelector: {}
  policyTypes: [Ingress]
  ingress:
  - from:
    - podSelector: {}
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Start the dedicated cluster and install policy enforcement

Default kind networking does not enforce NetworkPolicy. The cluster config disables it so Cilium can take its place.

```bash
kind create cluster --name principal-004 --config lab/cluster.yaml
helm repo add cilium https://helm.cilium.io/
helm repo update
helm install cilium cilium/cilium --kube-context kind-principal-004 --namespace kube-system --set ipam.mode=kubernetes --wait --timeout 5m
kubectl --context kind-principal-004 get nodes
helm list --kube-context kind-principal-004 -n kube-system > evidence/cni-version.txt
```

**Expected result:** The node is Ready and the Cilium Helm release is deployed. Stop if Cilium is not healthy.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Create the consumers and capture allowed traffic

Use an explicit context on every kubectl command to keep this exercise on its disposable cluster.

```bash
kubectl --context kind-principal-004 apply -f lab/workloads.yaml
kubectl --context kind-principal-004 apply -f lab/controls.yaml
kubectl --context kind-principal-004 -n team-a rollout status deployment/web --timeout=120s
kubectl --context kind-principal-004 -n team-b rollout status deployment/web --timeout=120s
kubectl --context kind-principal-004 -n team-b run probe --image=busybox:1.37 --restart=Never --command -- sleep 3600
kubectl --context kind-principal-004 -n team-b wait --for=condition=Ready pod/probe --timeout=120s
kubectl --context kind-principal-004 -n team-b exec probe -- wget -qO- -T 3 http://web | tee evidence/allowed.html
```

**Expected result:** The same-namespace request returns the nginx welcome page.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Attempt cross-tenant traffic and API access

The network test uses team-b service DNS; DNS remains available because only ingress is constrained. Test API authorization independently.

```bash
kubectl --context kind-principal-004 -n team-a run probe --image=busybox:1.37 --restart=Never --command -- sleep 3600
kubectl --context kind-principal-004 -n team-a wait --for=condition=Ready pod/probe --timeout=120s
if kubectl --context kind-principal-004 -n team-a exec probe -- wget -qO- -T 3 http://web.team-b.svc.cluster.local > evidence/denied.txt 2>&1; then exit 1; fi
kubectl --context kind-principal-004 auth can-i list pods --as=system:serviceaccount:team-a:default -n team-a
if kubectl --context kind-principal-004 auth can-i list pods --as=system:serviceaccount:team-a:default -n team-b > evidence/rbac.txt; then exit 1; fi
```

**Expected result:** The HTTP request times out; own-namespace pod listing is yes and team-b access is no. A timeout alone does not prove RBAC.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Exceed the quota, then restore the tenant

Scaling changes desired state even when the quota prevents new pods; inspect events rather than assuming the scale command itself must fail.

```bash
kubectl --context kind-principal-004 -n team-a scale deployment/web --replicas=8
kubectl --context kind-principal-004 -n team-a get resourcequota
kubectl --context kind-principal-004 -n team-a get events --sort-by=.metadata.creationTimestamp | tee evidence/quota-events.txt
kubectl --context kind-principal-004 -n team-b exec probe -- wget -qO- -T 3 http://web > evidence/billing-during-load.html
kubectl --context kind-principal-004 -n team-a scale deployment/web --replicas=1
kubectl --context kind-principal-004 -n team-a rollout status deployment/web --timeout=120s
```

**Expected result:** Events eventually show exceeded quota. Billing continues serving and Checkout returns to one replica. Repeat get events if controller reconciliation has not occurred yet.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 7. Interpret results and complete the design

Compare namespace isolation with separate clusters in the ADR. This demonstrates ingress, RBAC, and pod-count limits; it does not prove egress isolation or CPU fairness. Record requests/limits and probe latency under a bounded load before making those claims. Cleanup: kind delete cluster --name principal-004.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.
- **Pods remain Pending or a rollout times out:** inspect `kubectl --context kind-principal-004 get pods -A -o wide` and `kubectl --context kind-principal-004 get events -A --sort-by=.metadata.creationTimestamp`. Distinguish insufficient capacity, image pulls, policy enforcement, and the deliberately injected failure.

## Verification

In a reproducible environment, simulate a situation in which a tenant exhausts its quota and sends traffic to another tenant; demonstrate isolation, effective limits, and recovery of the affected tenant. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
