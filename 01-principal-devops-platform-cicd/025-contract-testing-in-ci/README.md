# 025. Contract testing in CI

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 025
- **Level:** Principal Engineer

## What to do

Design a registry and execution process for provider-consumer contracts as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Pact](https://docs.pact.io/): generate consumer contracts and verify providers.
- [Pact Broker](https://docs.pact.io/pact_broker/can_i_deploy): store version relationships and evaluate deployment compatibility.
- Docker Compose and a local CI script: run a provider, two consumers, and the broker.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Give provider and consumer builds immutable version identifiers. Publishing contracts to the disposable local broker is part of the lab, not a remote release.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Write consumer tests for the fields and behaviors each team actually uses, including errors and optional fields. Generate contracts from those interactions.
2. Publish contracts locally with consumer version and branch metadata. Verify the provider against both contracts and publish the verification results.
3. Remove a field still used by team B and rerun verification. Use can-i-deploy against the versions recorded as deployed in the lab and demonstrate a blocked decision.
4. Restore compatibility with an additive field or versioned endpoint. Migrate team A first, keeping B compatible, then update B and retire the old interaction only when safe.
5. Test missing verification results and an expired compatibility exception. Detect deployed-version drift, restore the previous provider, and check both consumers continue passing their real interactions.

## Evidence to collect

Consumer contracts, provider results, broker compatibility matrix, blocked deployment decision, and coexistence/rollback evidence.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a provider removes a field that is still in use; block the change and allow compatible migration between versions. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
