# 001. Engineering workstation and review

- **Track:** Staff stack integration capstone
- **Status:** pending; no implementation or evidence is supplied
- **Prerequisites:** [01/022](../../01-principal-devops-platform-cicd/022-reproducible-builds/README.md) · [01/024](../../01-principal-devops-platform-cicd/024-scalable-integration-pipeline/README.md) · [01/047](../../01-principal-devops-platform-cicd/047-platform-change-governance/README.md)

## Purpose

Build one reproducible command-line service with a TypeScript API, a Python analysis script and a small Go and Rust contract reader. Review the same change through GitHub and GitLab without relying on editor-only behavior.

## Stack

- Linux and Bash
- TypeScript/JavaScript on Node.js
- Python
- Go and Rust
- Git, GitHub and GitLab

## Tools

- Linux
- Bash
- Git
- GitHub
- GitLab
- VS Code
- Node.js
- TypeScript
- JavaScript
- Python
- Go
- Rust
- npm
- pnpm
- lockfiles
- ESLint
- TypeScript compiler
- static analysis
- unit testing
- code review

Every listed item requires a concrete command or reviewed artifact in [SPEC.md](SPEC.md); naming it is insufficient. Local containers, fixtures and test accounts keep the exercise reproducible. Commands shown below validate the catalog, not your implementation.

## Build

1. Create one CLI that reads a versioned JSON contract and prints the same canonical result from TypeScript and Python; write tiny Go and Rust readers and compare their outputs.
2. Make npm and pnpm installs reproducible from lockfiles, then add format, static analysis, type-check and test commands that run without the editor.
3. Open a reviewable change on GitHub and a mirrored change or merge request on GitLab; explain one rejected review comment and one accepted correction in an ADR.

Create the implementation under this exercise directory. Add scripts or a Makefile that a second engineer can run from a fresh checkout. Keep secrets and private data out of the repository.

## Failure and recovery

- **Inject:** Change a required contract field and a locked dependency; the consumer test and clean install must fail before repair.
- **Recover:** Restore compatibility and pin the dependency; both package-manager installs and all four language checks must pass.

## Expected result

A fresh checkout produces identical canonical output in all four languages, zero unreviewed contract breaks and reproducible install/test logs.

## Verification and evidence

From the repository root, verify the catalog first:

```bash
npm ci
npm run validate
```

Then run the commands you created for this capstone. Save tool versions, exact inputs, commands, observation windows, passing output, failing output and recovery output in an `evidence/` directory. Complete [SPEC.md](SPEC.md) with owners, budgets, alternatives and links to those files. A README or fixture alone does not meet the acceptance criteria.

[Capstone index](../README.md) · [TypeScript track](../../README.md)
