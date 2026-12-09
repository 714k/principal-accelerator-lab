# Recovery Lab

**Area:** Platform Architecture · **Milestone:** 05 · **Status:** scaffolded

Backup, failover and game-day coordination.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3205 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Create an independently restorable data backup with a manifest.
2. Run a scoped fault injection and record RTO/RPO.
3. Coordinate service owners through an incident timeline.

- **Failure to inject:** Remove the primary and corrupt one backup copy before restoration.
- **Recovery:** Reject the corrupt copy, restore the valid one and return both consumers to service.
- **Acceptance evidence:** Verified restore, measured recovery and data-loss windows, and a reviewed incident record.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [01/041](../../../exercises/01-principal-devops-platform-cicd/041-dns-and-service-discovery/README.md) · [01/042](../../../exercises/01-principal-devops-platform-cicd/042-certificate-and-pki-management/README.md) · [01/045](../../../exercises/01-principal-devops-platform-cicd/045-backups-and-verifiable-restoration/README.md) · [01/048](../../../exercises/01-principal-devops-platform-cicd/048-multi-team-incident-response/README.md) · [01/049](../../../exercises/01-principal-devops-platform-cicd/049-platform-war-game/README.md).

[Global milestone](../../milestones/05-recovery-and-governance.md) · [Area](../README.md) · [App index](../../README.md)
