# Staff stack integration capstones

The 150 category exercises introduce individual mechanisms. These **nine additional exercises** require an integrated implementation and real tool output for the complete [required stack inventory](required-tools.json). The inventory contains 138 distinct named tools and skills, each assigned to at least one capstone and checked by `npm run validate`.

| ID | Exercise | Main proof |
| --- | --- | --- |
| 001 | [Engineering workstation and review](001-engineering-workstation-and-review/README.md) | Four-language contract, reproducible installs and reviewed changes. |
| 002 | [API, data and distributed contracts](002-api-data-and-distributed-contracts/README.md) | Transaction, outbox, cache, object store, queue and search recovery. |
| 003 | [Frontend application platform](003-frontend-application-platform/README.md) | React/Next.js/Vite coexistence and hydration. |
| 004 | [Frontend quality, accessibility and security](004-frontend-quality-accessibility-and-security/README.md) | Browser matrix, accessibility, security and real performance measurements. |
| 005 | [Cloud infrastructure and supply chain](005-cloud-infrastructure-and-supply-chain/README.md) | Three isolated cloud sandboxes, signed artifact and cleanup. |
| 006 | [Delivery, observability and reliability](006-delivery-observability-and-reliability/README.md) | Two CI systems, telemetry, dashboard, canary and rollback. |
| 007 | [AI product and evaluation](007-ai-product-and-evaluation/README.md) | Two provider adapters, cohort eval, human review and A/B decision. |
| 008 | [RAG, agents and AI security](008-rag-agents-and-ai-security/README.md) | Authorized retrieval, citations and tool-execution boundary. |
| 009 | [Platform product and staff leadership](009-platform-product-and-staff-leadership/README.md) | Catalog, adoption, cost, review and retirement evidence. |

## How to complete a capstone

1. Finish its linked prerequisites and read its [acceptance record](001-engineering-workstation-and-review/SPEC.md) format.
2. Implement the tasks in the capstone folder, adding the dependency manifests, scripts, source, tests and infrastructure files needed for a fresh checkout.
3. Declare budgets before running; save actual tool versions, commands, success, fault and recovery evidence. Use test accounts and isolated local services. Keep credentials and private data out of the repository.
4. Complete its `SPEC.md` acceptance matrix and ADR. Mark its [tracker](TRACKER.csv) row `done` only when every required tool and failure/recovery criterion has reviewed evidence.

The supplied capstones are **exercise specifications**, not completed solutions. `npm run validate` checks their structure and tool coverage; it does not claim that an external tool was installed or mastered. Cloud and paid provider capstones require accounts and may incur cost when a learner chooses to run them.

The accessibility capstone asks for NVDA and VoiceOver, which require access to Windows and macOS respectively. Use separate test machines or documented remote devices; a Linux-only browser run cannot satisfy those rows.

[TypeScript track](../README.md)
