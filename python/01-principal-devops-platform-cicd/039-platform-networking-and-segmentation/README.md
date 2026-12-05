# 039. Platform networking and segmentation

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 039
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/01-principal-devops-platform-cicd/039-platform-networking-and-segmentation/README.md).

## What to do

Design a connectivity policy based on identity and declared dependencies as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

Checkout is allowed to call its own API but must not reach Billing. Billing accepts only callers explicitly labeled access=billing. You will enforce this matrix with Cilium and prove that removing an allowed identity label closes access. Labels are authorization selectors here, not cryptographic workload identity.

## Tools and prerequisites

Docker Engine/Desktop, kubectl, kind, Helm, and Bash. [Cilium installation for kind](https://docs.cilium.io/en/stable/installation/kind/).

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
cd python/01-principal-devops-platform-cicd/039-platform-networking-and-segmentation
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

**`lab/policy.yaml`**

```bash
mkdir -p lab
cat > lab/policy.yaml <<'LABFILE'
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: {name: billing-ingress, namespace: team-b}
spec:
  podSelector: {matchLabels: {app: web}}
  policyTypes: [Ingress]
  ingress:
  - from:
    - podSelector: {matchLabels: {access: billing}}
    ports:
    - protocol: TCP
      port: 80
LABFILE
```

The program uses only the files shown above. Read its input loading, validation, and state-writing sections before execution so you can trace each decision to a concrete input. Do not replace failed checks with hardcoded passing output.

### 3. Start enforced networking and deploy both services

Cilium is required because creating a NetworkPolicy object does not guarantee that a CNI enforces it.

```bash
kind create cluster --name principal-039 --config lab/cluster.yaml
helm repo add cilium https://helm.cilium.io/
helm repo update
helm install cilium cilium/cilium --kube-context kind-principal-039 --namespace kube-system --set ipam.mode=kubernetes --wait --timeout 5m
kubectl --context kind-principal-039 apply -f lab/workloads.yaml
kubectl --context kind-principal-039 apply -f lab/policy.yaml
kubectl --context kind-principal-039 -n team-b rollout status deployment/web --timeout=180s
```

**Expected result:** Both services run; Billing ingress is restricted to matching pods in its own namespace.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 4. Verify allowed and forbidden callers

The same pod label in another namespace is not enough because this selector is namespace-scoped.

```bash
kubectl --context kind-principal-039 -n team-b run probe --image=busybox:1.37 --labels=access=billing --restart=Never --command -- sleep 3600
kubectl --context kind-principal-039 -n team-a run probe --image=busybox:1.37 --labels=access=billing --restart=Never --command -- sleep 3600
kubectl --context kind-principal-039 -n team-b wait --for=condition=Ready pod/probe --timeout=120s
kubectl --context kind-principal-039 -n team-a wait --for=condition=Ready pod/probe --timeout=120s
kubectl --context kind-principal-039 -n team-b exec probe -- wget -qO- -T 3 http://web > evidence/allowed.html
if kubectl --context kind-principal-039 -n team-a exec probe -- wget -qO- -T 3 http://web.team-b.svc.cluster.local > evidence/lateral-denied.txt 2>&1; then exit 1; fi
```

**Expected result:** The approved Billing caller succeeds and the cross-tenant caller times out.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 5. Remove and restore the caller permission

The test changes caller identity metadata, not the service or its availability. Wait briefly for policy propagation if a result has not changed yet.

```bash
kubectl --context kind-principal-039 -n team-b label pod/probe access-
if kubectl --context kind-principal-039 -n team-b exec probe -- wget -qO- -T 3 http://web > evidence/removed-label.txt 2>&1; then exit 1; fi
kubectl --context kind-principal-039 -n team-b label pod/probe access=billing
kubectl --context kind-principal-039 -n team-b exec probe -- wget -qO- -T 3 http://web > evidence/restored.html
```

**Expected result:** Removing the label blocks access; restoring it permits the declared path again.

If the actual result differs, inspect the captured `evidence/` file and the referenced input before continuing. A command inside `if ...; then exit 1; fi` is deliberately expected to fail; unexpected success stops the walkthrough.

### 6. Interpret results and complete the design

Compare namespace-local selectors with namespaceSelector plus podSelector for intentionally shared dependencies. Enforce who may edit labels with RBAC/admission: a compromised caller able to relabel itself can defeat a label-only design. This policy covers ingress to Billing, not all egress or authenticated mTLS identity. Cleanup: kind delete cluster --name principal-039.

Use your editor to complete **section 5 of [SPEC.md](SPEC.md)**. Include the exact commands and tool versions, the observed baseline/failure/recovery outputs, two design alternatives, the selected trade-off, and limitations of the prototype. Refer to the actual evidence filenames from the steps above. Do not copy the expected result into the log as if it were an observation.

For the remaining acceptance criteria, create `lab/acceptance.md` with one row per criterion in SPEC section 4: **criterion, implementation/configuration path, command, expected threshold, observed result, evidence path, pass/fail**. Define numeric measurement windows, latency/error/cost budgets, and recovery thresholds appropriate to this prototype; label synthetic units and model time explicitly. Record ownership, supported/rejected contract versions, drift detection, an approved exception with expiry, coexistence, and rollback. Any unimplemented control remains a failing/open row, never an assumed pass.

Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working. Set `done` only when every required criterion has verifiable evidence, including the additional checks called out above. The guided lab is a starting implementation; it does not automatically satisfy every production concern in the SPEC.

## Troubleshooting and reruns

- **File not found:** run `pwd`; it must end with this exercise directory. Run the file-creation blocks before the execution blocks and preserve the `lab/` prefix.
- **Unexpected state on a rerun:** preserve the old `lab/` and `evidence/` directories under different names, create fresh ones, and start again at step 2. State-dependent migrations and database seeding are intended to start once from clean inputs.
- **Expected rejection stops a pipeline:** keep the illustrated `if` wrapper; with `pipefail`, a rejected gate correctly has a nonzero exit. Read stderr captured by `2>&1`.
- **Pods remain Pending or a rollout times out:** inspect `kubectl --context kind-principal-039 get pods -A -o wide` and `kubectl --context kind-principal-039 get events -A --sort-by=.metadata.creationTimestamp`. Distinguish insufficient capacity, image pulls, policy enforcement, and the deliberately injected failure.

## Verification

In a reproducible environment, simulate a situation in which a compromised service attempts lateral access to another tenant; block the unauthorized flow and maintain permitted connections. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
