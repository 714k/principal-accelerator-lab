# 003. Frontend application platform

- **Track:** Staff stack integration capstone
- **Status:** pending; no implementation or evidence is supplied
- **Prerequisites:** [02/001](../../02-principal-frontend-architecture/001-multi-team-frontend-platform/README.md) · [02/008](../../02-principal-frontend-architecture/008-design-system-as-a-product/README.md) · [02/009](../../02-principal-frontend-architecture/009-cross-platform-design-tokens/README.md) · [02/030](../../02-principal-frontend-architecture/030-hydration-and-ui-consistency/README.md) · [02/046](../../02-principal-frontend-architecture/046-framework-migration-strategy/README.md)

## Purpose

Ship two independently deployed consumer views through a shared shell and design system with compatible server and browser rendering.

## Stack

- HTML, CSS and browser DOM
- React and Next.js
- Vite-built modules
- TypeScript/Node.js
- npm and pnpm
- design tokens, localization and browser cache

## Tools

- HTML
- CSS
- DOM
- React
- Next.js
- Vite
- npm
- pnpm
- browser DevTools
- design tokens
- Intl APIs
- responsive design
- server-side rendering
- frontend caching

Every listed item requires a concrete command or reviewed artifact in [SPEC.md](SPEC.md); naming it is insufficient. Local containers, fixtures and test accounts keep the exercise reproducible. Commands shown below validate the catalog, not your implementation.

## Build

1. Build a Next.js shell and two Vite-built React consumers using one versioned component/token package; preserve an older consumer during a component upgrade.
2. Render a localized, responsive route on the server and hydrate it with the same snapshot; compare bundle digests and cache keys by route and identity.
3. Measure bundle size and first render in browser DevTools for both consumers under a declared budget.

Create the implementation under this exercise directory. Add scripts or a Makefile that a second engineer can run from a fresh checkout. Keep secrets and private data out of the repository.

## Failure and recovery

- **Inject:** Remove a used component prop, change a token reference and hydrate with a different theme or locale.
- **Recover:** Restore a compatibility bridge and aligned snapshot; both consumers render and interact without hydration warnings.

## Expected result

Two consumer routes work independently, old and new component versions coexist, and locale, token and cache tests pass.

## Verification and evidence

From the repository root, verify the catalog first:

```bash
npm ci
npm run validate
```

Then run the commands you created for this capstone. Save tool versions, exact inputs, commands, observation windows, passing output, failing output and recovery output in an `evidence/` directory. Complete [SPEC.md](SPEC.md) with owners, budgets, alternatives and links to those files. A README or fixture alone does not meet the acceptance criteria.

[Capstone index](../README.md) · [TypeScript track](../../README.md)
