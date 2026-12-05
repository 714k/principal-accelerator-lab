# 050. Platform evolution strategy

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 050
- **Level:** Principal Engineer

## What to do

Design a roadmap for migration, adoption, and retirement with product metrics as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- Python and CSV: model adoption, migration effort, operating cost, and retirement milestones.
- Docker Compose or kind: run old and new platform generations for two consumers.
- OpenAPI/JSON Schema checks and k6: verify compatibility, user impact, and rollback.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create minimal v1/v2 platform implementations or reproducible simulations. Give each consumer a current version, owner, migration estimate, and service objective.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Inventory capabilities, contracts, consumers, operating costs, and product metrics. Compare incremental evolution with a replacement platform and document the budget assumptions.
2. Define a roadmap with coexistence limits, migration waves, compatibility adapters, support ownership, retirement gates, and rollback deadlines. Include the cost of operating both generations.
3. Migrate a representative service to v2 while another remains on v1. Measure onboarding/migration time, adoption, availability, latency, and operator effort against the baseline.
4. Inject an incompatible contract or a dual-operation budget overrun. Pause expansion, contain the impact, and demonstrate the representative service returning to v1 with intact data.
5. Refine the roadmap using observed costs and migration evidence. Detect an untracked consumer, test an expiring retirement exception, and verify that retirement remains blocked until compatibility, adoption, and recovery criteria are met.

## Evidence to collect

Consumer inventory, alternatives and cost model, roadmap, measured pilot adoption, compatibility gates, and verified rollback.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which two platform generations must coexist with limited budgets; migrate a representative service, measure adoption, and demonstrate rollback. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
