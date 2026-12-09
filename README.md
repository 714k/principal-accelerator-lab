# Principal Accelerator Lab

Practical exercises to develop **Principal Engineer** judgment in shared platforms and systems, organized by language. The Python track contains the 150 original exercises; the TypeScript / Node.js track contains 150 variants (50 per category) plus nine staff stack integration capstones.

## Language tracks

| Track | Available exercises | Index and progress |
| --- | --- | --- |
| Python | 150: 50 per category | [Index](python/README.md) · [Tracker](python/TRACKER.csv) |
| TypeScript / Node.js | 159: 50 per category plus 9 integration capstones | [Index and trackers](typescript-nodejs/README.md) |

The TypeScript/Node.js track also has [15 independent app scaffolds and five milestones](typescript-nodejs/apps/README.md) for applying the exercises across Staff, Platform and AI Product Engineering.

```text
python/
  README.md
  TRACKER.csv
  01-principal-devops-platform-cicd/
  02-principal-frontend-architecture/
  03-principal-ai-systems-llmops/
typescript-nodejs/
  README.md
  01-principal-devops-platform-cicd/
    README.md
    TRACKER.csv
    package.json
    001-internal-platform-as-a-product/
    ...
    050-platform-evolution-strategy/
  02-principal-frontend-architecture/
  03-principal-ai-systems-llmops/
  04-staff-stack-capstones/
```

## Categories

| Category | Python | TypeScript / Node.js |
| --- | --- | --- |
| DevOps, Platform & CI/CD | [50 exercises](python/01-principal-devops-platform-cicd/) | [50 exercises](typescript-nodejs/01-principal-devops-platform-cicd/README.md) |
| Frontend Architecture | [50 exercises](python/02-principal-frontend-architecture/) | [50 exercises](typescript-nodejs/02-principal-frontend-architecture/README.md) |
| AI Systems / LLMOps | [50 exercises](python/03-principal-ai-systems-llmops/) | [50 exercises](typescript-nodejs/03-principal-ai-systems-llmops/README.md) |

Numbering restarts at `001` within each category. Use language, category and number to identify a variant. Existing numbers and completion statuses are preserved. The Python track also includes infrastructure and tool-specific labs; each README lists its prerequisites.

## Approach

Each exercise requires designing for multiple teams or services: versioned contracts and standards, guardrails, security, and governance; SLIs/SLOs and error, latency, and cost budgets; zero-downtime migrations and contingency plans or rollback. Exercises examine drift, cascading failures, and explicit trade-offs. The goal is to produce reproducible evidence and well-founded decisions, rather than complete applications.

## Workflow

### Run TypeScript from the repository root

With Node.js 22.18+ and npm, run these commands from the repository root:

```bash
npm ci
npm run check
npm run test:devops -- 001
npm run lab:devops -- 001
npm run benchmark:001
```

`npm ci` installs the three TypeScript workspaces. `npm run check` checks all three categories. Run all TypeScript tests or demonstrations with `npm test` or `npm run lab`. Category projects retain their own commands and lockfiles.

1. Choose a language, category and exercise; read its `README.md` and `SPEC.md`. Setup commands start from the repository root unless stated otherwise.
2. Define the scope, metrics, and thresholds before building a simulation, prototype, or contract test proportionate to the risk.
3. Run normal and failure scenarios, verify migration and recovery, and document results and decisions in the exercise's ADR log.
4. Update the corresponding language tracker linked above: use `pending`, `in_progress`, or `done` in `status` and a verifiable path or reference in `evidence`. Mark an exercise as `done` only when its criteria are met and evidence is available.

Tracker `path` values are relative to the repository root, including the language directory. The Python tracker identifies rows by `area` and `number`; the TypeScript tracker additionally includes `track`.
