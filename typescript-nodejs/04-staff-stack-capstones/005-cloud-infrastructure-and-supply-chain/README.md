# 005. Cloud infrastructure and supply chain

- **Track:** Staff stack integration capstone
- **Status:** pending; no implementation or evidence is supplied
- **Prerequisites:** [01/016](../../01-principal-devops-platform-cicd/016-declarative-infrastructure-governance/README.md) · [01/021](../../01-principal-devops-platform-cicd/021-software-supply-chain/README.md) · [01/033](../../01-principal-devops-platform-cicd/033-container-image-strategy/README.md) · [01/035](../../01-principal-devops-platform-cicd/035-kubernetes-cluster-design/README.md) · [01/039](../../01-principal-devops-platform-cicd/039-platform-networking-and-segmentation/README.md) · [01/042](../../01-principal-devops-platform-cicd/042-certificate-and-pki-management/README.md)

## Purpose

Provision, inspect and clean up one minimal service in each cloud sandbox, then reproduce its container and Kubernetes controls locally.

## Stack

- Linux, DNS and TLS
- Terraform on AWS, Azure and Google Cloud
- Docker image and registry
- Kubernetes on kind
- OIDC, secrets, SBOM and signatures

## Tools

- Linux networking
- DNS
- TLS
- OpenSSL
- Docker
- Kubernetes
- kind
- kubectl
- Terraform
- AWS
- Azure
- Google Cloud
- container registry
- Syft
- Cosign
- SBOM
- OIDC
- secrets manager
- SAST

Every listed item requires a concrete command or reviewed artifact in [SPEC.md](SPEC.md); naming it is insufficient. Local containers, fixtures and test accounts keep the exercise reproducible. Commands shown below validate the catalog, not your implementation.

## Build

1. Declare a spend cap and isolated credentials; use Terraform to plan/apply/destroy the smallest permitted resource in AWS, Azure and Google Cloud, recording redacted outputs and cleanup.
2. Build a non-root image, create an SBOM and signature, push to a test registry, then deploy the pinned digest to kind with network and resource policies.
3. Validate DNS/TLS and short-lived OIDC identity; show that a revoked secret or unsigned image is rejected before rollout.

Create the implementation under this exercise directory. Add scripts or a Makefile that a second engineer can run from a fresh checkout. Keep secrets and private data out of the repository.

## Failure and recovery

- **Inject:** Inject a mutable image tag, expired certificate, public network route and leaked long-lived credential in a test fixture.
- **Recover:** Pin and sign the image, restore valid TLS and least-privilege networking, rotate the test credential and destroy all sandbox resources.

## Expected result

Three sandbox cleanup receipts, one signed image digest, an admission denial for the unsafe image and a passing kind probe are recorded.

## Verification and evidence

From the repository root, verify the catalog first:

```bash
npm ci
npm run validate
```

Then run the commands you created for this capstone. Save tool versions, exact inputs, commands, observation windows, passing output, failing output and recovery output in an `evidence/` directory. Complete [SPEC.md](SPEC.md) with owners, budgets, alternatives and links to those files. A README or fixture alone does not meet the acceptance criteria.

[Capstone index](../README.md) · [TypeScript track](../../README.md)
