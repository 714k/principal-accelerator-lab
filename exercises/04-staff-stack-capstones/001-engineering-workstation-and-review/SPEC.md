# 001. Engineering workstation and review — acceptance record

**Status:** open. Fill this record with observed evidence; do not copy expected text as a result.

## Required-tool evidence

Record a version and command for software; for a skill such as review or mentoring, link the reviewed artifact and participant feedback. Mark a row done only after inspecting the actual output.

| Tool or skill | Command or reviewed artifact | Observed result / evidence | Status |
| --- | --- | --- | --- |
| Linux | pending | pending | open |
| Bash | pending | pending | open |
| Git | pending | pending | open |
| GitHub | pending | pending | open |
| GitLab | pending | pending | open |
| VS Code | pending | pending | open |
| Node.js | pending | pending | open |
| TypeScript | pending | pending | open |
| JavaScript | pending | pending | open |
| Python | pending | pending | open |
| Go | pending | pending | open |
| Rust | pending | pending | open |
| npm | pending | pending | open |
| pnpm | pending | pending | open |
| lockfiles | pending | pending | open |
| ESLint | pending | pending | open |
| TypeScript compiler | pending | pending | open |
| static analysis | pending | pending | open |
| unit testing | pending | pending | open |
| code review | pending | pending | open |

## Acceptance matrix

| Criterion | Command and observed result | Evidence | Status |
| --- | --- | --- | --- |
| Every required tool was exercised at its stated boundary; versions recorded. | pending | pending | open |
| Build tasks run from a fresh checkout with documented setup. | pending | pending | open |
| Injected failure is detected without crossing an ownership, security or data boundary. | pending | pending | open |
| Recovery passes the same workload and retains compatible consumer behavior. | pending | pending | open |
| Numeric correctness, latency, error and cost budgets have units and observation windows. | pending | pending | open |
| Owners, alternatives, rollout, rollback and residual risks are reviewed. | pending | pending | open |

## Decision log

- Environment and tool versions: pending.
- Date, participants and owners: pending.
- Inputs, commands and observation windows: pending.
- Baseline and expected result: A fresh checkout produces identical canonical output in all four languages, zero unreviewed contract breaks and reproducible install/test logs.
- Injected failure and blast radius: Change a required contract field and a locked dependency; the consumer test and clean install must fail before repair.
- Recovery and rollback trigger: Restore compatibility and pin the dependency; both package-manager installs and all four language checks must pass.
- Measured budgets and trade-offs: pending.
- Decision, limitations and follow-up: pending.

[Exercise](README.md)
