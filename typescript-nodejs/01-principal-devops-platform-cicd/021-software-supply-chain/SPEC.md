# 021. Software supply chain — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/01-principal-devops-platform-cicd/021`

**Initial status:** pending

Sign artifact bytes with an ephemeral Ed25519 key; evaluate provenance and SBOM risk separately from signature validity.

Assign platform and consumer owners, identify trusted inputs and describe the failure boundary. Consult the [original design specification](../../../python/01-principal-devops-platform-cicd/021-software-supply-chain/SPEC.md) for the wider architecture questions. The TypeScript implementation tasks below are required for this variant.

## 2. Required implementation work

1. Bind the SBOM and provenance digests into the signed manifest and verify all references.
2. Add trusted builder identities and an expiring vulnerability exception scoped to an artifact digest.

Document contract compatibility, drift detection and a guarded migration or policy change. Record any exception with owner, approver, reason and expiry; no model response, request payload or unavailable policy service may silently grant an exception.

## 3. Platform tool practicum

**Progression:** Intermediate to advanced. **Tools:** Syft, Cosign and a container registry; Sigstore verification; software composition analysis (SCA). Complete the [README practicum](README.md) with actual tool versions, commands, successful output, injected failure, recovery and one design trade-off. This requirement stays open until the integration is exercised.

## 4. Verification and acceptance

| Criterion | Command / implementation | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Additional tool coverage: Run an SCA scan against the built dependency graph, inject a known vulnerable package and block the image even when its signature is valid. Record command, failure and recovery evidence. | pending | pending | open |
| Additional tool coverage: Verify the Cosign signature against Sigstore identity evidence, tamper with the image digest and show admission rejects the altered artifact. Record command, failure and recovery evidence. | pending | pending | open |
| Platform tool practicum: Generate an SBOM, sign an image digest, reject a tampered image and verify the accepted artifact by digest before deployment. Record success, failure and recovery with commands and tool versions. | pending | pending | open |
| Every named fixture in `fixtures.ts` produces its documented output or rejection; input objects remain unchanged. | `npm test -- 021` | pending | open |
| Bind the SBOM and provenance digests into the signed manifest and verify all references. | pending | pending | open |
| Add trusted builder identities and an expiring vulnerability exception scoped to an artifact digest. | pending | pending | open |
| Both consumers have baseline, fault and recovery evidence; thresholds and windows are declared before execution. | pending | pending | open |
| Version compatibility, trust boundaries, drift/exception handling and rollback triggers are documented with tests where executable. | pending | pending | open |
| Type checking and all exercise tests pass; remaining production concerns are identified without claiming them solved. | `npm run check` | pending | open |

## 5. Limits and trade-offs

This is a local decision or state model. It does not provision infrastructure, enforce a kernel boundary or establish production availability.

Compare at least two implementable designs for this scenario using your observations. Explain correctness versus latency, isolation versus reuse and operating cost. A local model result is not evidence of a browser, distributed transaction, cloud deployment or model quality unless that system was actually exercised.

## 6. Execution and decision log (ADR)

- **Date, participants, owners and versions:** pending.
- **Contracts, trust boundaries and assumptions:** pending.
- **Budgets, units and observation windows:** pending.
- **Baseline commands, results and evidence:** pending.
- **Fault, blast radius and recovery evidence:** pending.
- **Migration/coexistence and rollback trigger:** pending.
- **Drift, exceptions and expiration:** pending.
- **Alternatives, decision and measured trade-offs:** pending.
- **Residual risks and follow-up owners:** pending.

Mark this variant `done` in the [category tracker](../TRACKER.csv) only when every required row has verifiable evidence.
