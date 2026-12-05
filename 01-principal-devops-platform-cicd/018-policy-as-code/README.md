# 018. Policy as code

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 018
- **Level:** Principal Engineer

## What to do

Design a library of security policies and time-limited exceptions as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [OPA](https://www.openpolicyagent.org/docs) and Conftest: evaluate policy over manifests and exception data.
- YAML/JSON fixtures and a local CI script: test policies reproducibly for two teams.
- kind and kubectl, optional: demonstrate the same controls against disposable workloads.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create valid and invalid service manifests and a separate exception registry. Use a supplied evaluation timestamp so expiry tests do not depend on wall-clock timing.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define versioned policies for public exposure, privileged execution, required ownership, and resource limits. Include rule IDs and actionable rejection messages.
2. Write passing and failing fixtures for both teams and run policy tests before evaluating deployment files. Prove an invalid shared template fails the gate.
3. Create a lab exception referencing one rule, resource, owner, approver, reason, and expiry. Check that it cannot exempt another team or unrelated violation.
4. Evaluate before and after expiry, with a missing approval, and with an outdated policy bundle. Verify default rejection for invalid or expired exception data.
5. Roll the policy from report-only to enforcement for one consumer, then both. Detect an out-of-band policy change and rehearse reverting the bundle while retaining mandatory controls and decision logs.

## Evidence to collect

Policy bundle, fixtures, rule-test output, scoped exception records, expiry decisions, and rollout/rollback report.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a public template violates a rule and a team requests an exception; block the violation and demonstrate exception approval, traceability, and expiration. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
