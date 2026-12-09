# 003. Model selection and evaluation — Specification

## 1. Scope and ownership

**ID:** `typescript-nodejs/03-principal-ai-systems-llmops/003`

**Initial status:** pending

Select a candidate model only when every labeled cohort meets its quality floor and modeled cost stays within budget.

Assign platform and consumer owners, identify trusted inputs and describe the failure boundary. Consult the [original design specification](../../../python/03-principal-ai-systems-llmops/003-model-selection-and-evaluation/SPEC.md) for the wider architecture questions. The TypeScript implementation tasks below are required for this variant.

## 2. Required implementation work

1. Evaluate two frozen output datasets with confidence intervals and separate critical-cohort thresholds.
2. Record quality, latency and cost trade-offs; refuse promotion when an aggregate improvement masks Support regression.

Document contract compatibility, drift detection and a guarded migration or policy change. Record any exception with owner, approver, reason and expiry; no model response, request payload or unavailable policy service may silently grant an exception.

## 3. Tool practicum

**Progression:** Basic to intermediate. **Tools:** promptfoo and versioned evaluation datasets. Complete the [README practicum](README.md) with real commands, tool versions, success, failure and recovery evidence. This row remains open until the tool integration is exercised.

## 4. Verification and acceptance

| Criterion | Command / implementation | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Tool practicum: Identical cases and scoring rules are used for both candidates; a critical-cohort regression blocks promotion. | pending | pending | open |
| Every named fixture in `fixtures.ts` produces its documented output or rejection; input objects remain unchanged. | `npm test -- 003` | pending | open |
| Evaluate two frozen output datasets with confidence intervals and separate critical-cohort thresholds. | pending | pending | open |
| Record quality, latency and cost trade-offs; refuse promotion when an aggregate improvement masks Support regression. | pending | pending | open |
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
