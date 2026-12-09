# 004. Frontend quality, accessibility and security

- **Track:** Staff stack integration capstone
- **Status:** pending; no implementation or evidence is supplied
- **Prerequisites:** [02/011](../../02-principal-frontend-architecture/011-accessibility-as-a-contract/README.md) · [02/022](../../02-principal-frontend-architecture/022-frontend-content-security/README.md) · [02/026](../../02-principal-frontend-architecture/026-web-performance-budgets/README.md) · [02/038](../../02-principal-frontend-architecture/038-frontend-testing-strategy/README.md) · [02/040](../../02-principal-frontend-architecture/040-continuous-accessibility-testing/README.md) · [02/045](../../02-principal-frontend-architecture/045-browser-compatibility/README.md)

## Purpose

Verify a real browser application across engines, devices, accessibility modes, security boundaries and performance measurements.

## Stack

- React web application
- Vitest/Jest and Testing Library
- Playwright across Chromium, Firefox and WebKit
- Lighthouse, WebPageTest and Core Web Vitals
- WCAG 2.2 and assistive technology
- CSP, authorization and consent

## Tools

- Vitest
- Jest
- Testing Library
- Playwright
- visual regression testing
- Lighthouse
- WebPageTest
- Core Web Vitals
- Chrome DevTools
- Firefox DevTools
- WCAG 2.2
- axe-core
- NVDA
- VoiceOver
- screen reader
- CSP
- XSS testing
- authentication
- authorization
- privacy consent

Every listed item requires a concrete command or reviewed artifact in [SPEC.md](SPEC.md); naming it is insufficient. Local containers, fixtures and test accounts keep the exercise reproducible. Commands shown below validate the catalog, not your implementation.

## Build

1. Create unit, component, contract, visual and browser suites; run Playwright in Chromium, Firefox and WebKit at desktop and mobile widths.
2. Run keyboard and screen-reader checks for a nested dialog and test CSP, malicious markup, revoked access and revoked consent in the browser.
3. Collect Lighthouse, WebPageTest and real-user Core Web Vitals observations in named windows; record route-level budgets and a reviewed visual diff.

Create the implementation under this exercise directory. Add scripts or a Makefile that a second engineer can run from a fresh checkout. Keep secrets and private data out of the repository.

## Failure and recovery

- **Inject:** Inject a focus escape, clipped control, XSS payload, unauthorized action and slow low-volume browser cohort.
- **Recover:** Fix each defect and rerun the same browser matrix without weakening assertions or budgets.

## Expected result

All browser engines pass, keyboard focus and screen-reader behavior are documented, denied actions stay denied and route/cohort budgets are met.

## Verification and evidence

From the repository root, verify the catalog first:

```bash
npm ci
npm run validate
```

Then run the commands you created for this capstone. Save tool versions, exact inputs, commands, observation windows, passing output, failing output and recovery output in an `evidence/` directory. Complete [SPEC.md](SPEC.md) with owners, budgets, alternatives and links to those files. A README or fixture alone does not meet the acceptance criteria.

[Capstone index](../README.md) · [TypeScript track](../../README.md)
