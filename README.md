# Principal Accelerator Lab

Practical TypeScript/Node.js exercises for developing Principal Engineer judgment, with independent applications for applying what you learn.

## Structure

- [Exercises](exercises/README.md): 150 labs in three categories and nine integration capstones.
- [Apps](apps/README.md): 15 independent applications organized into five milestones.

The exercises cover [DevOps and Platform](exercises/01-principal-devops-platform-cicd/README.md), [Frontend Architecture](exercises/02-principal-frontend-architecture/README.md), and [AI Systems and LLMOps](exercises/03-principal-ai-systems-llmops/README.md). Each category has its own tracker, tests, and run commands.

## Getting started

With Node.js 22.18+ and npm, run from the repository root:

```bash
npm ci
npm run validate
npm run check
npm test
npm run test:devops -- 001
npm run lab:devops -- 001
npm run benchmark:001
```

Read each exercise's `README.md` and `SPEC.md` before starting. Record results and evidence in the corresponding tracker. Apps have their own `BUILD.md` guides and can be started from their directories with `npm start`.
