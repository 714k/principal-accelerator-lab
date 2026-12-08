# 009. Platform product and staff leadership

- **Track:** Staff stack integration capstone
- **Status:** pending; no implementation or evidence is supplied
- **Prerequisites:** [01/001](../../01-principal-devops-platform-cicd/001-internal-platform-as-a-product/README.md) · [01/002](../../01-principal-devops-platform-cicd/002-multi-team-golden-paths/README.md) · [01/043](../../01-principal-devops-platform-cicd/043-shared-cost-management/README.md) · [01/047](../../01-principal-devops-platform-cicd/047-platform-change-governance/README.md) · [01/050](../../01-principal-devops-platform-cicd/050-platform-evolution-strategy/README.md) · [02/050](../../02-principal-frontend-architecture/050-frontend-platform-evolution/README.md) · [03/050](../../03-principal-ai-systems-llmops/050-llmops-governance-and-evolution/README.md)

## Purpose

Treat the shared platform as a product with a catalog, paved paths, adoption and cost metrics, explicit owners and an evidence-based retirement plan.

## Stack

- Backstage service catalog and templates
- GitHub/GitLab change workflow
- adoption, cost and developer experience data
- ADR, architecture review and migration plan

## Tools

- Backstage
- service catalog
- self-service templates
- golden paths
- developer experience survey
- ADR
- architecture review
- cost allocation
- migration planning
- mentoring
- GitHub
- GitLab

Every listed item requires a concrete command or reviewed artifact in [SPEC.md](SPEC.md); naming it is insufficient. Local containers, fixtures and test accounts keep the exercise reproducible. Commands shown below validate the catalog, not your implementation.

## Build

1. Publish two service templates and a catalog entry with owner, contract version, on-call route and measured onboarding time for each consumer.
2. Collect adoption, support load, error budget and shared cost by team; interview two users and record a before/after developer experience measure.
3. Lead a documented architecture review comparing two designs, mentor another engineer through a rollback drill and publish a deprecation plan with observed legacy use.

Create the implementation under this exercise directory. Add scripts or a Makefile that a second engineer can run from a fresh checkout. Keep secrets and private data out of the repository.

## Failure and recovery

- **Inject:** Inject an unowned service, an expired exception and a proposed retirement while one consumer still uses the old contract.
- **Recover:** Assign ownership, renew only an approved scoped exception and retain coexistence until probes and usage data permit retirement.

## Expected result

Catalog entries, two onboarding traces, adoption/cost report, review decisions and rollback/retirement evidence are linked from the ADR.

## Verification and evidence

From the repository root, verify the catalog first:

```bash
npm ci
npm run validate
```

Then run the commands you created for this capstone. Save tool versions, exact inputs, commands, observation windows, passing output, failing output and recovery output in an `evidence/` directory. Complete [SPEC.md](SPEC.md) with owners, budgets, alternatives and links to those files. A README or fixture alone does not meet the acceptance criteria.

[Capstone index](../README.md) · [TypeScript track](../../README.md)
