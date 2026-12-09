# TypeScript / Node.js track

**159 exercises available: 150 category labs (50 per category) and nine integration capstones.** Each category lab includes executable TypeScript, a demonstration, tests, implementation tasks and an acceptance specification. The supplied category baselines run locally without Python or external credentials.

| Category | Exercises | Progress |
| --- | --- | --- |
| [DevOps, Platform & CI/CD](01-principal-devops-platform-cicd/README.md) | 001–050 | [Tracker](01-principal-devops-platform-cicd/TRACKER.csv) |
| [Frontend Architecture](02-principal-frontend-architecture/README.md) | 001–050 | [Tracker](02-principal-frontend-architecture/TRACKER.csv) |
| [AI Systems & LLMOps](03-principal-ai-systems-llmops/README.md) | 001–050 | [Tracker](03-principal-ai-systems-llmops/TRACKER.csv) |
| [Staff stack integration](04-staff-stack-capstones/README.md) | 001–009 capstones | [Tracker](04-staff-stack-capstones/TRACKER.csv) |

## Independent application milestones

The [application area](apps/README.md) contains 15 independent TypeScript/Node.js scaffolds: five for Staff Software Engineering, five for Platform Architecture, and five for AI Product Engineering. Each app has its own package and port. Five [milestones](apps/milestones/README.md) map exercises 001–050 in each category to app deliverables, failure/recovery evidence, and an [app tracker](apps/TRACKER.csv). The scaffolds start locally; their product features remain learner work.

## Start one category

Use Node.js **22.18+** and npm. From the repository root:

```bash
cd typescript-nodejs/01-principal-devops-platform-cicd
npm ci
npm run check
npm test
npm run lab -- 001
```

Substitute either other 50-lab category to run its own npm project. Each of those categories has a lockfile, a tracker and independent exercise numbers. The integration capstones have their own setup and acceptance records. Tracker paths start at the repository root.

## Validate the complete track

From the repository root:

```bash
cd typescript-nodejs
npm run setup
npm run validate
npm run check
npm test
npm run lab
```

`setup` installs each category's locked dependencies. `validate` checks numbering, files, fixtures, local documentation links, setup paths and trackers. `check`, `test` and `lab` run across all three categories. GitHub Actions runs these checks for each category on pull requests.

The nine [integration capstones](04-staff-stack-capstones/README.md) cover the [named stack inventory](04-staff-stack-capstones/required-tools.json) that the category labs alone do not exercise. Their implementation and evidence are learner work; `npm run validate` verifies specifications and coverage, not external-tool proficiency.

## Learning workflow

Predict the scenario, inspect its implementation, execute failure and recovery cases, then implement every extension in its README. Record actual evidence and decisions in SPEC. Baseline tests passing does not mean the exercise is complete; mark its tracker row `done` only when all criteria are met.

Most baselines model decisions and state locally. Real Node APIs are used where relevant, including crypto, filesystem checkpoints, asynchronous cancellation and dynamic imports. Browser behavior, live infrastructure and provider quality require the integration work described in each exercise. The simulated budgets and scores are not production measurements.

## Staff stack mastery path

Each exercise now has a **Stack mastery checkpoint**. The supplied demonstration establishes the baseline; the checkpoint requires using a named tool to build an extension and saving its version, command, successful output, injected failure and recovery in `evidence/`. Add an automated failure-boundary assertion and explain a design trade-off in `SPEC.md`. A passing fixture test by itself is not evidence of tool proficiency. Install tools named by the checkpoint as needed; the supplied baselines still need only Node.js and npm.

Use these exercises as anchors for the broader stack. The notation `01/016` means exercise 016 in DevOps, `02/011` means exercise 011 in Frontend, and `03/032` means exercise 032 in AI Systems.

| Competency | Practice anchors | Evidence to retain |
| --- | --- | --- |
| TypeScript, Node.js, tests and runtime validation | All 150; `01/001`, `02/003`, `03/041` | Type check, tests, malformed-input rejection and recovery. |
| Python and statistical analysis | `03/003`, `03/008`, `03/032`, `03/047` | Recompute cohort metrics from frozen data in Python and compare with TypeScript results. |
| SQL, transactions and data modeling | `01/028`, `01/029`, `01/046`, `03/014`, `03/015`, `03/024` | Schema, transaction or query, concurrent/failure test and rollback. |
| Bash, Git, code review and CI | `01/022`–`01/026`, `01/047`, `02/007`, `02/047` | Reproducible commands, reviewed change, CI result and release/rollback note. |
| APIs, events and distributed systems | `01/003`, `01/007`, `01/010`, `01/025`, `01/046`, `02/015`, `03/018` | Versioned contract, compatibility test, deadline/idempotency test. |
| Storage, cache, queues and search | `01/017`, `01/044`–`01/046`, `02/018`, `03/024`–`03/030`, `03/037` | Persistence, stale-state or replay failure and recovery. |
| Docker and artifact security | `01/021`–`01/023`, `01/026`, `01/033`–`01/034`, `03/045` | Built artifact digest, isolation probe and admission decision. |
| Terraform, Kubernetes and cloud architecture | `01/005`, `01/016`, `01/035`–`01/039` | Local plan/topology and failure probe; a real cloud claim needs a separate sandbox run. |
| CI/CD, rollout and GitOps | `01/024`–`01/031`, `02/041`–`02/042` | Pipeline failure, canary gate, immutable artifact and rollback. |
| Observability, SLO and incidents | `01/011`–`01/015`, `01/048`–`01/049`, `03/022`, `03/046` | Trace/metric/log correlation, alert decision, incident timeline and error-budget window. |
| React, frontend architecture and design systems | `02/001`–`02/010`, `02/030`, `02/046` | Working component or shell contract, version coexistence and browser test. |
| Browser performance and accessibility | `02/011`–`02/013`, `02/026`–`02/031`, `02/039`–`02/040`, `02/045` | Playwright/browser observations, performance budget and keyboard/assistive-technology check. |
| Frontend security and privacy | `02/020`–`02/025`, `02/044` | Server authorization, CSP or consent failure test and redacted telemetry. |
| Provider APIs, prompts and model evaluation | `03/001`–`03/008`, `03/044`, `03/047`–`03/050` | Versioned adapter/prompt, frozen eval set, cohort results, cost and rollback. |
| RAG, embeddings and retrieval permissions | `03/024`–`03/037` | Ingestion lineage, versioned index, ranking metrics, ACL and citation checks. |
| Agents, MCP and tool authorization | `03/010`–`03/023`, `03/034`, `03/049` | Tool contract, authenticated authority, approval/replay boundary and injected attack. |
| AI product UX, safety, latency and cost | `03/009`, `03/038`–`03/043`, `03/048` | User-visible abstention/refusal, complete-request latency, quota and canary decision. |
| Staff-level design and coordination | Every `SPEC.md`; `01/043`, `01/047`–`01/050`, `02/050`, `03/050` | Owners, ADR, alternatives, numeric budgets, migration sequence and residual risk. |

For Go or Rust exposure, read the implementation of a dependency used in `01/035` or `03/045` and document one boundary between its API and the TypeScript lab. This is a code-reading task; it does not claim implementation proficiency in that language. For Linux, DNS and TLS, use the concrete probes in `01/034`, `01/041` and `01/042`.

The local labs do not prove proficiency with a live cloud account, real browser users, or a live AI provider. For those claims, repeat the relevant checkpoint in an isolated sandbox with real measurements and record the account/tool version, cost, access boundary and cleanup. Do not place credentials or private data in exercise evidence.

[Python track](../python/README.md) · [Repository overview](../README.md)
