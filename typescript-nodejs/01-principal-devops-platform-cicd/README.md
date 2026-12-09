# TypeScript / Node.js — DevOps, Platform & CI/CD

**50 exercises available, numbered 001–050.** Each matches the corresponding topic in the Python category and includes an executable reference baseline, demonstration, tests, required extensions and acceptance criteria. Creating the exercise or passing baseline tests does not complete the learning work.

## Setup and commands

Use Node.js **22.18+** and npm. From the repository root:

```bash
cd typescript-nodejs/01-principal-devops-platform-cicd
npm ci
npm run check
npm test
npm run lab -- 001
```

| Command from this category | Action |
| --- | --- |
| `npm ci` | Install the locked development dependencies. |
| `npm run check` | Check all TypeScript and shared helpers without emitting JavaScript. |
| `npm test` | Run all 50 exercise test files. |
| `npm test -- 025` | Run exercise 025 tests only. |
| `npm run lab -- 025` | Execute exercise 025 scenarios. |
| `npm run lab` | Execute all 50 demonstrations in order. |

The runner resolves paths relative to its script, does not rely on shell glob expansion and exits 2 for unknown exercise numbers. Runtime code uses Node built-ins; no Python, cloud credentials or paid provider is required for the supplied baselines. Installation needs network access.

## Exercises

### Platform tooling path: first ten exercises

The supplied TypeScript/Node.js models remain the starting point. The **platform tool practicum** in each exercise is additional hands-on work required to finish that exercise. Run it in an isolated local environment or a disposable cloud sandbox, record actual commands and outputs in its `evidence/` directory, and leave the tracker open until its new acceptance row is satisfied. This sequence grows from a service catalog and reproducible packaging to API contracts, isolation, infrastructure, recovery, reconciliation, observability and resilience.

| Stage | Exercise | Platform tools and outcome |
| --- | --- | --- |
| Basic | 001 | Git and Backstage: catalog ownership and a reviewable service record. |
| Basic | 002 | Docker Compose and Backstage Scaffolder: reproducible, versioned service templates. |
| Basic → intermediate | 003 | OpenAPI and contract tests: versioned provisioning API and consumer compatibility; API gateway. |
| Intermediate | 004 | Kubernetes, `kubectl` and RBAC: tenant boundaries and quota enforcement. |
| Intermediate | 005 | Terraform or OpenTofu: a reviewable two-region topology and failover plan; load balancer and cloud network routing. |
| Intermediate | 006 | PostgreSQL, `pg_dump`/`pg_restore` and Docker Compose: independent restore. |
| Intermediate → advanced | 007 | Kubernetes, Kustomize and Argo CD: desired-state reconciliation and controller outage. |
| Advanced | 008 | Prometheus and Grafana: saturation signals and capacity decisions. |
| Advanced | 009 | k6 and Toxiproxy: bounded fault injection and measured recovery. |
| Advanced | 010 | OpenTelemetry Collector and Jaeger: traceable retries, bulkheads and circuit breaks. |

GraphQL, service mesh, supply-chain tools and AI product tooling belong to later exercises whose scenarios call for them. The table names the primary tools for this first batch; each practicum includes success, failure and recovery evidence.

| Number | Exercise |
| --- | --- |
| 001 | [Internal platform as a product](001-internal-platform-as-a-product/README.md) |
| 002 | [Multi-team golden paths](002-multi-team-golden-paths/README.md) |
| 003 | [Platform contracts and APIs](003-platform-contracts-and-apis/README.md) |
| 004 | [Tenancy and isolation model](004-tenancy-and-isolation/README.md) |
| 005 | [Multi-region architecture](005-multi-region-architecture/README.md) |
| 006 | [Disaster recovery](006-disaster-recovery/README.md) |
| 007 | [Control plane continuity](007-control-plane-continuity/README.md) |
| 008 | [Capacity and saturation management](008-capacity-and-saturation-management/README.md) |
| 009 | [Resilience engineering](009-resilience-engineering/README.md) |
| 010 | [Dependencies and cascading failures](010-dependencies-and-cascading-failures/README.md) |
| 011 | [Platform SLIs and SLOs](011-platform-slis-and-slos/README.md) |
| 012 | [Operational error budgets](012-operational-error-budgets/README.md) |
| 013 | [Federated observability](013-federated-observability/README.md) |
| 014 | [User-focused alerting](014-user-focused-alerting/README.md) |
| 015 | [Telemetry cardinality and cost](015-telemetry-cardinality-and-cost/README.md) |
| 016 | [Declarative infrastructure governance](016-declarative-infrastructure-governance/README.md) |
| 017 | [Infrastructure state management](017-infrastructure-state-management/README.md) |
| 018 | [Policy as code](018-policy-as-code/README.md) |
| 019 | [Federated workload identity](019-federated-workload-identity/README.md) |
| 020 | [Zero-downtime secret rotation](020-zero-downtime-secret-rotation/README.md) |
| 021 | [Software supply chain](021-software-supply-chain/README.md) |
| 022 | [Reproducible builds](022-reproducible-builds/README.md) |
| 023 | [Shared runner strategy](023-shared-runner-strategy/README.md) |
| 024 | [Scalable integration pipeline](024-scalable-integration-pipeline/README.md) |
| 025 | [Contract testing in CI](025-contract-testing-in-ci/README.md) |
| 026 | [Immutable artifact promotion](026-immutable-artifact-promotion/README.md) |
| 027 | [SLO-based canary deployments](027-slo-based-canary-deployments/README.md) |
| 028 | [Blue-green deployments](028-blue-green-deployments/README.md) |
| 029 | [Expand-contract data migrations](029-expand-contract-data-migrations/README.md) |
| 030 | [Feature flag governance](030-feature-flag-governance/README.md) |
| 031 | [GitOps and reconciliation](031-gitops-and-reconciliation/README.md) |
| 032 | [Multi-environment configuration management](032-multi-environment-configuration/README.md) |
| 033 | [Container image strategy](033-container-image-strategy/README.md) |
| 034 | [Container runtime security](034-container-runtime-security/README.md) |
| 035 | [Kubernetes cluster design](035-kubernetes-cluster-design/README.md) |
| 036 | [Kubernetes admission policies](036-kubernetes-admission-policies/README.md) |
| 037 | [Autoscaling and stability](037-autoscaling-and-stability/README.md) |
| 038 | [Workload scheduling and eviction](038-workload-scheduling-and-eviction/README.md) |
| 039 | [Platform networking and segmentation](039-platform-networking-and-segmentation/README.md) |
| 040 | [Service mesh and resilience boundaries](040-service-mesh-resilience-boundaries/README.md) |
| 041 | [DNS and service discovery](041-dns-and-service-discovery/README.md) |
| 042 | [Certificate and PKI management](042-certificate-and-pki-management/README.md) |
| 043 | [Shared cost management](043-shared-cost-management/README.md) |
| 044 | [Storage optimization](044-storage-optimization/README.md) |
| 045 | [Backups and verifiable restoration](045-backups-and-verifiable-restoration/README.md) |
| 046 | [Reliable asynchronous processing](046-reliable-asynchronous-processing/README.md) |
| 047 | [Platform change governance](047-platform-change-governance/README.md) |
| 048 | [Multi-team incident response](048-multi-team-incident-response/README.md) |
| 049 | [Platform war game](049-platform-war-game/README.md) |
| 050 | [Platform evolution strategy](050-platform-evolution-strategy/README.md) |

## Tooling path: exercises 011–050

Each course adds a required practicum tied to its scenario. The TypeScript/Node.js baseline remains runnable without external services; completion requires real tool output and a failure/recovery record. The full steps and acceptance criterion are in each exercise.

| Stage | Exercise | Tools |
| --- | --- | --- |
| Intermediate | 011 | OpenTelemetry, Prometheus and Grafana. |
| Intermediate | 012 | Prometheus and Grafana. |
| Intermediate | 013 | OpenTelemetry Collector, Jaeger and Loki; Elasticsearch and Kibana (ELK); Grafana Tempo. |
| Intermediate | 014 | Alertmanager and Prometheus. |
| Intermediate | 015 | Prometheus and Grafana. |
| Intermediate | 016 | Terraform or OpenTofu and Checkov; Crossplane. |
| Intermediate | 017 | Terraform or OpenTofu remote state. |
| Intermediate | 018 | OPA/Rego and Conftest. |
| Intermediate | 019 | OIDC, SPIFFE/SPIRE and Kubernetes ServiceAccounts; cloud IAM. |
| Intermediate | 020 | Vault or a cloud secrets manager. |
| Intermediate to advanced | 021 | Syft, Cosign and a container registry; Sigstore verification; software composition analysis (SCA). |
| Intermediate to advanced | 022 | Docker BuildKit and npm lockfiles. |
| Intermediate to advanced | 023 | Docker and GitHub Actions runners. |
| Intermediate to advanced | 024 | GitHub Actions and Docker Compose; GitLab CI. |
| Intermediate to advanced | 025 | Pact or Schemathesis and OpenAPI; gRPC and Protocol Buffers. |
| Intermediate to advanced | 026 | Cosign and Argo CD. |
| Intermediate to advanced | 027 | Argo Rollouts, Prometheus and Grafana. |
| Intermediate to advanced | 028 | Kubernetes and Argo Rollouts. |
| Intermediate to advanced | 029 | PostgreSQL and a migration runner; MySQL. |
| Intermediate to advanced | 030 | OpenFeature and flagd. |
| Advanced | 031 | Argo CD and Kustomize; Flux. |
| Advanced | 032 | Kustomize and JSON Schema. |
| Advanced | 033 | Docker BuildKit and Trivy. |
| Advanced | 034 | Docker, Trivy and Falco. |
| Advanced | 035 | kind, kubectl and Helm; Kubernetes Gateway API. |
| Advanced | 036 | Kyverno or OPA Gatekeeper. |
| Advanced | 037 | Kubernetes HPA, KEDA and Prometheus. |
| Advanced | 038 | kubectl and PodDisruptionBudget. |
| Advanced | 039 | Cilium or Calico NetworkPolicy; eBPF observability. |
| Advanced | 040 | Istio or Linkerd and Envoy metrics. |
| Advanced | 041 | dig, CoreDNS and kubectl. |
| Advanced | 042 | OpenSSL and cert-manager. |
| Advanced | 043 | OpenCost and Grafana. |
| Advanced | 044 | Kubernetes CSI volumes and object storage. |
| Advanced | 045 | PostgreSQL, pgBackRest and object storage. |
| Advanced | 046 | PostgreSQL and Kafka or RabbitMQ; AsyncAPI. |
| Advanced | 047 | GitHub Actions and ADR records; C4 diagrams. |
| Advanced | 048 | Prometheus, Alertmanager and incident timeline. |
| Advanced | 049 | k6, Toxiproxy and Grafana. |
| Advanced | 050 | Backstage, OpenCost and developer survey. |

## Workflow and evidence

1. Read the selected README and SPEC, then inspect `lab.ts` and `demo.ts`. New labs include explicit `fixtures.ts` inputs and independently specified expected outputs; the initial ten DevOps labs define scenarios in their demos and tests.
2. Predict baseline, failure, recovery and boundary behavior. Execute the demonstration and tests, inspecting actual results.
3. Implement every required extension and add tests, setting numeric budgets and observation windows before the experiment.
4. Record observations in the exercise's `evidence/` directory and complete its acceptance matrix and ADR. Preserve old evidence before a rerun.
5. Update [TRACKER.csv](TRACKER.csv): `pending`, `in_progress` or `done`. Every criterion must have evidence before marking `done`.

Tracker paths are relative to the repository root. Python variants use a [separate tracker](../../python/TRACKER.csv); the language is part of the exercise identifier.

## Model boundaries

Most baselines are local state, contract or decision models. Some exercise actual Node crypto, filesystem, dynamic import, callback, timer or cancellation behavior. The README identifies the implemented mechanism and the additional integration work. Browser accessibility, rendering, cloud isolation, distributed durability and real model quality require the stated extensions and cannot be inferred from fixture results.

Shared [scenario helpers](../shared/scenarios.ts) execute the supplied cases and assert expected outputs, rejections and input immutability. They do not implement domain policy; each exercise owns its `run()` implementation. Runtime TypeScript stripping is separate from `npm run check`.

[Language index](../README.md) · [Python category](../../python/01-principal-devops-platform-cicd/) · [Repository overview](../../README.md)
