# 029. Permissions in RAG retrieval — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/03-principal-ai-systems-llmops/029`

**Initial status:** pending

Recheck the latest ACL at context assembly instead of trusting a stale permission decision made during retrieval.

Assign platform and consumer owners, identify trusted inputs and describe the failure boundary. Consult the [original design specification](../../../python/03-principal-ai-systems-llmops/029-rag-retrieval-permissions/SPEC.md) for the wider architecture questions. The TypeScript implementation tasks below are required for this variant.

## 2. Required implementation work

1. Carry source/ACL revisions through retrieval and fail closed when the authoritative ACL cannot be read.
2. Test permission revocation between search and generation and invalidate caches without exposing denied document identifiers to users.

Document contract compatibility, drift detection and a guarded migration or policy change. Record any exception with owner, approver, reason and expiry; no model response, request payload or unavailable policy service may silently grant an exception.

## 3. Tool practicum

**Progression:** Advanced. **Tools:** PostgreSQL row-level security and pgvector. Complete the [README practicum](README.md) with actual tool versions, commands, successful output, injected failure, recovery and one design trade-off. This requirement stays open until the integration is exercised.

## 4. Verification and acceptance

| Criterion | Command / implementation | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Tool practicum: Run retrieval as two tenants, inject a cross-tenant match and prove ACL filtering holds before and after reranking. Record success, failure and recovery with commands and tool versions. | pending | pending | open |
| Every named fixture in `fixtures.ts` produces its documented output or rejection; input objects remain unchanged. | `npm test -- 029` | pending | open |
| Carry source/ACL revisions through retrieval and fail closed when the authoritative ACL cannot be read. | pending | pending | open |
| Test permission revocation between search and generation and invalidate caches without exposing denied document identifiers to users. | pending | pending | open |
| Both consumers have baseline, fault and recovery evidence; thresholds and windows are declared before execution. | pending | pending | open |
| Version compatibility, trust boundaries, drift/exception handling and rollback triggers are documented with tests where executable. | pending | pending | open |
| Type checking and all exercise tests pass; remaining production concerns are identified without claiming them solved. | `npm run check` | pending | open |

## 5. Limits and trade-offs

This offline lab uses synthetic records and deterministic provider/tool behavior. It does not contact an AI provider or execute model-proposed external actions. Scores and costs are fixtures, not vendor benchmarks.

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
