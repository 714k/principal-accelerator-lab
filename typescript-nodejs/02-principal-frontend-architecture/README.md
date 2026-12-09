# TypeScript / Node.js — Frontend Architecture

**50 exercises available, numbered 001–050.** Each matches the corresponding topic in the Python category and includes an executable reference baseline, demonstration, tests, required extensions and acceptance criteria. Creating the exercise or passing baseline tests does not complete the learning work.

## Setup and commands

Use Node.js **22.18+** and npm. From the repository root:

```bash
cd typescript-nodejs/02-principal-frontend-architecture
npm ci
npm run check
npm test
npm run lab -- 001
```

| Command from this category | Action |
| --- | --- |
| `npm ci` | Install the locked development dependencies. |
| `npm run check` | Check all TypeScript and shared helpers without emitting JavaScript. |
| `npm test` | Run all 50 exercise test files. |
| `npm test -- 025` | Run exercise 025 tests only. |
| `npm run lab -- 025` | Execute exercise 025 scenarios. |
| `npm run lab` | Execute all 50 demonstrations in order. |

The runner resolves paths relative to its script, does not rely on shell glob expansion and exits 2 for unknown exercise numbers. Runtime code uses Node built-ins; no Python, cloud credentials or paid provider is required for the supplied baselines. Installation needs network access.

## Exercises

### Tooling path: first ten exercises

The supplied TypeScript/Node.js models remain the starting point. Each **tool practicum** below is additional required work for its exercise. Use local or disposable environments, record real commands and outputs under `evidence/`, and keep the acceptance row open until success, failure and recovery are demonstrated.

| Stage | Exercise | Tools |
| --- | --- | --- |
| Basic | 001 | Vite and npm workspaces; VS Code debugger and ESLint. |
| Basic | 002 | Webpack Module Federation and Playwright. |
| Basic to intermediate | 003 | Playwright and browser developer tools. |
| Intermediate | 004 | React server rendering and Playwright. |
| Intermediate | 005 | npm audit and OSV-Scanner. |
| Intermediate | 006 | Nx and TypeScript compiler API. |
| Intermediate to advanced | 007 | Git, npm pack and GitHub Actions. |
| Advanced | 008 | Storybook, Testing Library and axe-core. |
| Advanced | 009 | Style Dictionary and browser contrast checks. |
| Advanced | 010 | Changesets and Playwright. |

Later exercises cover the remaining tools that fit their scenarios. A passing local fixture alone does not establish proficiency with a browser, live provider or external service.

| Number | Exercise |
| --- | --- |
| 001 | [Multi-team frontend platform](001-multi-team-frontend-platform/README.md) |
| 002 | [Federated application architecture](002-federated-application-architecture/README.md) |
| 003 | [Shell-module contracts](003-shell-module-contracts/README.md) |
| 004 | [Server and client composition](004-server-and-client-composition/README.md) |
| 005 | [Frontend dependency governance](005-frontend-dependency-governance/README.md) |
| 006 | [Monorepo and ownership boundaries](006-monorepo-ownership-boundaries/README.md) |
| 007 | [Multi-repository strategy](007-multi-repository-strategy/README.md) |
| 008 | [Design system as a product](008-design-system-as-a-product/README.md) |
| 009 | [Cross-platform design tokens](009-cross-platform-design-tokens/README.md) |
| 010 | [Component versioning](010-component-versioning/README.md) |
| 011 | [Accessibility as a contract](011-accessibility-as-a-contract/README.md) |
| 012 | [Internationalization and localization](012-internationalization-and-localization/README.md) |
| 013 | [Theming and customization](013-theming-and-customization/README.md) |
| 014 | [Content governance and UX writing](014-content-governance-and-ux-writing/README.md) |
| 015 | [Frontend API contracts](015-frontend-api-contracts/README.md) |
| 016 | [Backend for frontend](016-backend-for-frontend/README.md) |
| 017 | [Federated GraphQL and clients](017-federated-graphql-and-clients/README.md) |
| 018 | [Client cache strategy](018-client-cache-strategy/README.md) |
| 019 | [Shared state between modules](019-shared-state-between-modules/README.md) |
| 020 | [Frontend authentication and sessions](020-frontend-authentication-and-sessions/README.md) |
| 021 | [UI authorization and capabilities](021-ui-authorization-and-capabilities/README.md) |
| 022 | [Frontend content security](022-frontend-content-security/README.md) |
| 023 | [Third-party code isolation](023-third-party-code-isolation/README.md) |
| 024 | [Privacy and consent](024-privacy-and-consent/README.md) |
| 025 | [User experience telemetry](025-user-experience-telemetry/README.md) |
| 026 | [Web performance budgets](026-web-performance-budgets/README.md) |
| 027 | [Core Web Vitals in production](027-core-web-vitals-in-production/README.md) |
| 028 | [Progressive loading and code splitting](028-progressive-loading-and-code-splitting/README.md) |
| 029 | [Hybrid rendering and caching](029-hybrid-rendering-and-caching/README.md) |
| 030 | [Hydration and UI consistency](030-hydration-and-ui-consistency/README.md) |
| 031 | [Adaptive images and assets](031-adaptive-images-and-assets/README.md) |
| 032 | [Navigation resilience](032-navigation-resilience/README.md) |
| 033 | [Offline design and synchronization](033-offline-design-and-synchronization/README.md) |
| 034 | [Distributed forms](034-distributed-forms/README.md) |
| 035 | [Uploads and long-running operations](035-uploads-and-long-running-operations/README.md) |
| 036 | [Scalable table architecture](036-scalable-table-architecture/README.md) |
| 037 | [Search and complex filters](037-search-and-complex-filters/README.md) |
| 038 | [Frontend testing strategy](038-frontend-testing-strategy/README.md) |
| 039 | [Visual testing governance](039-visual-testing-governance/README.md) |
| 040 | [Continuous accessibility testing](040-continuous-accessibility-testing/README.md) |
| 041 | [Frontend continuous delivery](041-frontend-continuous-delivery/README.md) |
| 042 | [Progressive UI rollout](042-progressive-ui-rollout/README.md) |
| 043 | [Feature flags in user experience](043-feature-flags-in-user-experience/README.md) |
| 044 | [Client error management](044-client-error-management/README.md) |
| 045 | [Browser compatibility](045-browser-compatibility/README.md) |
| 046 | [Framework migration strategy](046-framework-migration-strategy/README.md) |
| 047 | [Frontend package governance](047-frontend-package-governance/README.md) |
| 048 | [Extension architecture](048-extension-architecture/README.md) |
| 049 | [Frontend developer experience](049-frontend-developer-experience/README.md) |
| 050 | [Frontend platform evolution](050-frontend-platform-evolution/README.md) |

## Tooling path: exercises 011–050

Each course adds a required practicum tied to its scenario. The TypeScript/Node.js baseline remains runnable without external services; completion requires real tool output and a failure/recovery record. The full steps and acceptance criterion are in each exercise.

| Stage | Exercise | Tools |
| --- | --- | --- |
| Intermediate | 011 | Playwright, axe-core and NVDA or VoiceOver. |
| Intermediate | 012 | Intl APIs and Playwright. |
| Intermediate | 013 | Storybook and Playwright. |
| Intermediate | 014 | Playwright and DOM textContent. |
| Intermediate | 015 | OpenAPI, JSON Schema and Playwright; Postman or Insomnia. |
| Intermediate | 016 | node:http, OpenTelemetry and Playwright. |
| Intermediate | 017 | GraphQL.js, Apollo Client and GraphQL Inspector. |
| Intermediate | 018 | TanStack Query and BroadcastChannel. |
| Intermediate | 019 | BroadcastChannel and Playwright. |
| Intermediate | 020 | Playwright and OIDC test provider; OAuth 2.0 authorization code flow. |
| Intermediate to advanced | 021 | node:http and OpenFGA or OPA. |
| Intermediate to advanced | 022 | CSP, Playwright and OWASP ZAP. |
| Intermediate to advanced | 023 | iframe sandbox and Playwright. |
| Intermediate to advanced | 024 | Consent Management Platform test stub and Playwright. |
| Intermediate to advanced | 025 | OpenTelemetry web instrumentation and Grafana. |
| Intermediate to advanced | 026 | Vite bundle analyzer and Lighthouse. |
| Intermediate to advanced | 027 | web-vitals, Lighthouse and Chrome DevTools. |
| Intermediate to advanced | 028 | Vite and Playwright network throttling. |
| Intermediate to advanced | 029 | Next.js and HTTP cache headers. |
| Intermediate to advanced | 030 | React SSR, Playwright and browser console capture. |
| Advanced | 031 | srcset, sizes and Lighthouse. |
| Advanced | 032 | Playwright and browser storage APIs. |
| Advanced | 033 | IndexedDB and Playwright offline mode. |
| Advanced | 034 | React Hook Form and Playwright. |
| Advanced | 035 | node:http, Playwright and object storage emulator. |
| Advanced | 036 | TanStack Table, PostgreSQL and Playwright. |
| Advanced | 037 | Playwright, AbortController and OpenSearch. |
| Advanced | 038 | Vitest, Testing Library and Playwright; Cypress and Jest. |
| Advanced | 039 | Playwright screenshot tests and Storybook. |
| Advanced | 040 | axe-core, Playwright and NVDA or VoiceOver. |
| Advanced | 041 | GitHub Actions and immutable build manifests. |
| Advanced | 042 | OpenFeature and Playwright browser matrix. |
| Advanced | 043 | OpenFeature, React SSR and Playwright. |
| Advanced | 044 | Sentry and OpenTelemetry web instrumentation. |
| Advanced | 045 | Playwright Chromium, Firefox and WebKit. |
| Advanced | 046 | React Router and Playwright. |
| Advanced | 047 | npm lockfiles, Changesets and OSV-Scanner. |
| Advanced | 048 | dynamic import, Webpack Module Federation and Playwright. |
| Advanced | 049 | Nx, Vite and developer workflow metrics. |
| Advanced | 050 | Git usage records, Backstage and ADR. |

## Workflow and evidence

1. Read the selected README and SPEC, then inspect `lab.ts` and `demo.ts`. New labs include explicit `fixtures.ts` inputs and independently specified expected outputs; the initial ten DevOps labs define scenarios in their demos and tests.
2. Predict baseline, failure, recovery and boundary behavior. Execute the demonstration and tests, inspecting actual results.
3. Implement every required extension and add tests, setting numeric budgets and observation windows before the experiment.
4. Record observations in the exercise's `evidence/` directory and complete its acceptance matrix and ADR. Preserve old evidence before a rerun.
5. Update [TRACKER.csv](TRACKER.csv): `pending`, `in_progress` or `done`. Every criterion must have evidence before marking `done`.

Tracker paths are relative to the repository root. Python variants use a [separate tracker](../../python/TRACKER.csv); the language is part of the exercise identifier.

## Model boundaries

Most baselines are local state, contract or decision models. Some exercise actual Node crypto, filesystem, dynamic import, callback, timer or cancellation behavior. The README identifies the implemented mechanism and the additional integration work. Browser accessibility, rendering, cloud isolation, distributed durability and real model quality require the stated extensions and cannot be inferred from fixture results.

Shared [scenario helpers](../shared/scenarios.ts) execute the supplied cases and assert expected outputs, rejections and input immutability. They do not implement domain policy; each exercise owns its `run()` implementation. Runtime TypeScript stripping is separate from `npm run check`.

[Language index](../README.md) · [Python category](../../python/02-principal-frontend-architecture/) · [Repository overview](../../README.md)
