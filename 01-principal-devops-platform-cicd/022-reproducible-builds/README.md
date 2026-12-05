# 022. Reproducible builds

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 022
- **Level:** Principal Engineer

## What to do

Design a hermetic build process and a record of dependencies and tools as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which a mutable dependency changes between two runs; detect the divergence and reproduce the artifact from pinned inputs. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
