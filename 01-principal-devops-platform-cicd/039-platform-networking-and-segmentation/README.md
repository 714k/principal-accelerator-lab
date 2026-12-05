# 039. Platform networking and segmentation

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 039
- **Level:** Principal Engineer

## What to do

Design a connectivity policy based on identity and declared dependencies as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [Cilium on kind](https://docs.cilium.io/en/stable/installation/kind/) and kubectl: enforce and inspect network policy.
- NetworkPolicy and scoped service accounts: express dependency and tenant boundaries.
- curl, DNS tools, and optional Hubble: validate allowed/denied flows and capture connection evidence.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two tenants with frontend, API, and data fixtures. Install a policy-enforcing CNI and map permitted flows before adding default-deny rules.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define source/destination identities, ports, protocols, DNS access, shared services, and owners. Use standard NetworkPolicy for L3/L4 rules; model stronger authenticated identity separately if needed.
2. Apply ingress and egress default-deny policies, then allow only declared dependencies. Verify DNS and required service paths remain usable for both tenants.
3. Run a reachability matrix from each workload identity. Check permitted traffic succeeds and cross-tenant, undeclared ports, and unauthorized egress are denied.
4. Model a compromised workload by attempting lateral calls using its existing identity. Capture denied flows and confirm no policy change or token substitution was needed for the probe.
5. Introduce policy drift, detect it, and stage a compatible dependency-policy migration. Test an expiring network exception through an explicit cleanup mechanism and restore approved rules while monitoring permitted traffic.

## Evidence to collect

Dependency matrix, network policies, positive/negative flow results, denial evidence, and policy migration/restore measurements.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a compromised service attempts lateral access to another tenant; block the unauthorized flow and maintain permitted connections. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
