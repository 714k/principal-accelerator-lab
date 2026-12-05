# TypeScript / Node.js track

**150 exercises available: 50 per category.** Every exercise includes executable TypeScript, a demonstration, tests, implementation tasks and an acceptance specification. The supplied baselines run locally without Python or external credentials.

| Category | Exercises | Progress |
| --- | --- | --- |
| [DevOps, Platform & CI/CD](01-principal-devops-platform-cicd/README.md) | 001–050 | [Tracker](01-principal-devops-platform-cicd/TRACKER.csv) |
| [Frontend Architecture](02-principal-frontend-architecture/README.md) | 001–050 | [Tracker](02-principal-frontend-architecture/TRACKER.csv) |
| [AI Systems & LLMOps](03-principal-ai-systems-llmops/README.md) | 001–050 | [Tracker](03-principal-ai-systems-llmops/TRACKER.csv) |

## Start one category

Use Node.js **22.18+** and npm. From the repository root:

```bash
cd typescript-nodejs/01-principal-devops-platform-cicd
npm ci
npm run check
npm test
npm run lab -- 001
```

Substitute either other category to run its own npm project. Each category has a lockfile, a tracker and independent exercise numbers. Tracker paths start at the repository root.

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

## Learning workflow

Predict the scenario, inspect its implementation, execute failure and recovery cases, then implement every extension in its README. Record actual evidence and decisions in SPEC. Baseline tests passing does not mean the exercise is complete; mark its tracker row `done` only when all criteria are met.

Most baselines model decisions and state locally. Real Node APIs are used where relevant, including crypto, filesystem checkpoints, asynchronous cancellation and dynamic imports. Browser behavior, live infrastructure and provider quality require the integration work described in each exercise. The simulated budgets and scores are not production measurements.

[Python track](../python/README.md) · [Repository overview](../README.md)
