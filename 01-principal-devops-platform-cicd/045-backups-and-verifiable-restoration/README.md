# 045. Backups and verifiable restoration

- **Area:** Principal Systems, Cloud Platform, Containers & CI/CD
- **Number within the area:** 045
- **Level:** Principal Engineer

## What to do

Design a policy for immutable backups and periodic restoration exercises as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Tools

- [restic](https://restic.readthedocs.io/en/stable/) and PostgreSQL backup tools: encrypt and verify database-consistent backup data.
- A versioned object store with enforced Object Lock, or a clearly labeled permission-based local model: protect backup history.
- Python/SQL assertions and isolated recovery credentials: verify restored data and recovery objectives.

## Preparation

Work from this exercise directory. Create `lab/` for the prototype and `evidence/` for results; these are artifacts to build during the exercise, not supplied implementations. Install only the tools needed for the chosen approach and record their versions. Use disposable local resources.

Create two services with a known transaction ledger and at least two recovery points. Separate backup-writer, retention-administrator, and recovery-reader credentials.

Before building, read [SPEC.md](SPEC.md), assign owners, and set numeric SLOs, measurement windows, latency/error/cost budgets, and recovery thresholds. Record a healthy baseline for at least two consumers.

## Steps

1. Define backup consistency, frequency, retention, immutability threat model, encryption-key recovery, RPO/RTO, and restore ownership. Verify the recovery path does not use primary credentials.
2. Create database-consistent exports or physical backups, store checksums, and run repository verification. Test that the primary/backup-writer identity cannot delete protected historical objects.
3. Corrupt a disposable copy of the newest recovery point and simulate compromise of the primary credentials. Keep the protected backup repository unchanged.
4. Detect corruption and restore the older verified point into an isolated environment using recovery-only access. Replay available logs if included in the design, then check business invariants and latest recovered transaction.
5. Measure actual RPO/RTO and document whether the older point meets the target. Detect backup-policy drift, test expiring recovery access, and rehearse service cutover/return without overwriting the only good copy; record if local permissions fall short of real immutability.

## Evidence to collect

Backup manifest, retention/delete-denial proof, corruption check, isolated restore transcript, integrity results, and actual RPO/RTO.

Save inputs, commands, versions, timestamps, baseline/failure/recovery measurements, and pass/fail results under `evidence/`. Test supported and incompatible contract versions. In the [SPEC.md](SPEC.md) ADR log, compare at least two alternatives and record the chosen trade-off, residual risks, and follow-up owners. Update this exercise's row in [TRACKER.csv](../../TRACKER.csv) only after its acceptance criteria are verified.

## Verification

In a reproducible environment, simulate a situation in which a recent backup is corrupted and the primary credentials are compromised; restore from an older isolated backup and verify integrity and RPO. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
