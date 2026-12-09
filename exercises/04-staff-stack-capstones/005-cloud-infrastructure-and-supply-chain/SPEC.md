# 005. Cloud infrastructure and supply chain — acceptance record

**Status:** open. Fill this record with observed evidence; do not copy expected text as a result.

## Required-tool evidence

Record a version and command for software; for a skill such as review or mentoring, link the reviewed artifact and participant feedback. Mark a row done only after inspecting the actual output.

| Tool or skill | Command or reviewed artifact | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Linux networking | pending | pending | open |
| DNS | pending | pending | open |
| TLS | pending | pending | open |
| OpenSSL | pending | pending | open |
| Docker | pending | pending | open |
| Kubernetes | pending | pending | open |
| kind | pending | pending | open |
| kubectl | pending | pending | open |
| Terraform | pending | pending | open |
| AWS | pending | pending | open |
| Azure | pending | pending | open |
| Google Cloud | pending | pending | open |
| container registry | pending | pending | open |
| Syft | pending | pending | open |
| Cosign | pending | pending | open |
| SBOM | pending | pending | open |
| OIDC | pending | pending | open |
| secrets manager | pending | pending | open |
| SAST | pending | pending | open |

## Acceptance matrix

| Criterion | Command and observed result | Evidence | Status |
| --- | --- | --- | --- |
| Every required tool was exercised at its stated boundary; versions recorded. | pending | pending | open |
| Build tasks run from a fresh checkout with documented setup. | pending | pending | open |
| Injected failure is detected without crossing an ownership, security or data boundary. | pending | pending | open |
| Recovery passes the same workload and retains compatible consumer behavior. | pending | pending | open |
| Numeric correctness, latency, error and cost budgets have units and observation windows. | pending | pending | open |
| Owners, alternatives, rollout, rollback and residual risks are reviewed. | pending | pending | open |

## Decision log

- Environment and tool versions: pending.
- Date, participants and owners: pending.
- Inputs, commands and observation windows: pending.
- Baseline and expected result: Three sandbox cleanup receipts, one signed image digest, an admission denial for the unsafe image and a passing kind probe are recorded.
- Injected failure and blast radius: Inject a mutable image tag, expired certificate, public network route and leaked long-lived credential in a test fixture.
- Recovery and rollback trigger: Pin and sign the image, restore valid TLS and least-privilege networking, rotate the test credential and destroy all sandbox resources.
- Measured budgets and trade-offs: pending.
- Decision, limitations and follow-up: pending.

[Exercise](README.md)
