# 035. Uploads and long-running operations

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 035
- **Level:** Principal Engineer

## What to do

Design a protocol for progress, retries, and cancellation of long-running operations as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Verification

In a reproducible environment, simulate a situation in which the network disconnects during an upload and the user repeats the action; resume or report the failure without duplicating the operation and display consistent progress. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
