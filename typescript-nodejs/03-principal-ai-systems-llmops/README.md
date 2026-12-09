# TypeScript / Node.js — AI Systems & LLMOps

**50 exercises available, numbered 001–050.** Each matches the corresponding topic in the Python category and includes an executable reference baseline, demonstration, tests, required extensions and acceptance criteria. Creating the exercise or passing baseline tests does not complete the learning work.

## Setup and commands

Use Node.js **22.18+** and npm. From the repository root:

```bash
cd typescript-nodejs/03-principal-ai-systems-llmops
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
| Basic | 001 | PostgreSQL and Docker Compose. |
| Basic | 002 | OpenAI SDK, Anthropic SDK and recorded HTTP fixtures. |
| Basic to intermediate | 003 | promptfoo and versioned evaluation datasets. |
| Intermediate | 004 | Git, promptfoo and prompt artifact versions. |
| Intermediate | 005 | promptfoo and SHA-256 dataset manifests. |
| Intermediate | 006 | PostgreSQL and OpenFeature. |
| Intermediate to advanced | 007 | promptfoo red-team tests and OWASP LLM Top 10. |
| Advanced | 008 | Vega-Lite and versioned calibration data. |
| Advanced | 009 | React and Playwright. |
| Advanced | 010 | LangGraph.js and durable checkpoints. |

Later exercises cover the remaining tools that fit their scenarios. A passing local fixture alone does not establish proficiency with a browser, live provider or external service.

| Number | Exercise |
| --- | --- |
| 001 | [Multi-team AI platform](001-multi-team-ai-platform/README.md) |
| 002 | [Model gateway](002-model-gateway/README.md) |
| 003 | [Model selection and evaluation](003-model-selection-and-evaluation/README.md) |
| 004 | [Prompt versioning](004-prompt-versioning/README.md) |
| 005 | [Reproducible offline evaluation](005-reproducible-offline-evaluation/README.md) |
| 006 | [Online evaluation and experimentation](006-online-evaluation-and-experimentation/README.md) |
| 007 | [Adversarial evaluation datasets](007-adversarial-evaluation-datasets/README.md) |
| 008 | [Confidence calibration](008-confidence-calibration/README.md) |
| 009 | [UX for uncertainty](009-uncertainty-ux/README.md) |
| 010 | [LLM workflow orchestration](010-llm-workflow-orchestration/README.md) |
| 011 | [Agents with operational limits](011-agents-with-operational-limits/README.md) |
| 012 | [Multi-agent coordination](012-multi-agent-coordination/README.md) |
| 013 | [Agent memory](013-agent-memory/README.md) |
| 014 | [Workflow state and recovery](014-workflow-state-and-recovery/README.md) |
| 015 | [Idempotent tool execution](015-idempotent-tool-execution/README.md) |
| 016 | [Tool authorization](016-tool-authorization/README.md) |
| 017 | [Human approval of actions](017-human-approval-of-actions/README.md) |
| 018 | [MCP protocol and contracts](018-mcp-protocol-and-contracts/README.md) |
| 019 | [MCP tool discovery](019-mcp-tool-discovery/README.md) |
| 020 | [MCP server security](020-mcp-server-security/README.md) |
| 021 | [MCP identity and authorization](021-mcp-identity-and-authorization/README.md) |
| 022 | [MCP tool observability](022-mcp-tool-observability/README.md) |
| 023 | [MCP resource lifecycle](023-mcp-resource-lifecycle/README.md) |
| 024 | [RAG ingestion design](024-rag-ingestion-design/README.md) |
| 025 | [RAG chunking and metadata](025-rag-chunking-and-metadata/README.md) |
| 026 | [Embedding versioning](026-embedding-versioning/README.md) |
| 027 | [Hybrid search](027-hybrid-search/README.md) |
| 028 | [Reranking and latency budgets](028-reranking-and-latency-budgets/README.md) |
| 029 | [Permissions in RAG retrieval](029-rag-retrieval-permissions/README.md) |
| 030 | [Index freshness and invalidation](030-index-freshness-and-invalidation/README.md) |
| 031 | [Answer citations and provenance](031-answer-citations-and-provenance/README.md) |
| 032 | [RAG retrieval evaluation](032-rag-retrieval-evaluation/README.md) |
| 033 | [RAG grounding evaluation](033-rag-grounding-evaluation/README.md) |
| 034 | [Prompt injection defense](034-prompt-injection-defense/README.md) |
| 035 | [Data protection in prompts](035-prompt-data-protection/README.md) |
| 036 | [AI data governance](036-ai-data-governance/README.md) |
| 037 | [Secure semantic caching](037-secure-semantic-caching/README.md) |
| 038 | [Token and cost budgets](038-token-and-cost-budgets/README.md) |
| 039 | [LLM latency budgets](039-llm-latency-budgets/README.md) |
| 040 | [Streaming and cancellation](040-streaming-and-cancellation/README.md) |
| 041 | [Structured outputs and validation](041-structured-outputs-and-validation/README.md) |
| 042 | [Refusal and abstention handling](042-refusal-and-abstention-handling/README.md) |
| 043 | [Moderation and content policies](043-moderation-and-content-policies/README.md) |
| 044 | [Provider resilience](044-provider-resilience/README.md) |
| 045 | [Generated code execution security](045-generated-code-execution-security/README.md) |
| 046 | [LLM observability and tracing](046-llm-observability-and-tracing/README.md) |
| 047 | [Quality drift detection](047-quality-drift-detection/README.md) |
| 048 | [Progressive model rollout](048-progressive-model-rollout/README.md) |
| 049 | [AI incident response](049-ai-incident-response/README.md) |
| 050 | [LLMOps governance and evolution](050-llmops-governance-and-evolution/README.md) |

## Tooling path: exercises 011–050

Each course adds a required practicum tied to its scenario. The TypeScript/Node.js baseline remains runnable without external services; completion requires real tool output and a failure/recovery record. The full steps and acceptance criterion are in each exercise.

| Stage | Exercise | Tools |
| --- | --- | --- |
| Intermediate to advanced | 011 | LangGraph.js and OpenTelemetry. |
| Intermediate to advanced | 012 | LangGraph.js and PostgreSQL. |
| Intermediate to advanced | 013 | Redis and PostgreSQL. |
| Intermediate to advanced | 014 | PostgreSQL and LangGraph.js checkpoints. |
| Intermediate to advanced | 015 | PostgreSQL unique constraints and Redis. |
| Intermediate to advanced | 016 | OPA/Rego and authenticated tool dispatcher. |
| Intermediate to advanced | 017 | signed approval records and PostgreSQL. |
| Intermediate to advanced | 018 | MCP TypeScript SDK and JSON-RPC. |
| Intermediate to advanced | 019 | MCP TypeScript SDK and schema cache. |
| Intermediate to advanced | 020 | MCP TypeScript SDK and OWASP LLM tests. |
| Advanced | 021 | OIDC and MCP TypeScript SDK. |
| Advanced | 022 | OpenTelemetry Collector and Jaeger. |
| Advanced | 023 | MCP resources and HTTP cache validators. |
| Advanced | 024 | PostgreSQL and object storage; LangChain and LlamaIndex. |
| Advanced | 025 | PostgreSQL and chunk metadata validator. |
| Advanced | 026 | pgvector and embedding version manifests. |
| Advanced | 027 | PostgreSQL full-text search and pgvector. |
| Advanced | 028 | reranker adapter and OpenTelemetry. |
| Advanced | 029 | PostgreSQL row-level security and pgvector. |
| Advanced | 030 | object storage events and PostgreSQL tombstones. |
| Advanced | 031 | citation validator and Playwright. |
| Advanced | 032 | promptfoo and frozen relevance judgments. |
| Advanced | 033 | promptfoo and human-reviewed grounding set. |
| Advanced | 034 | promptfoo red-team tests and OWASP LLM Top 10. |
| Advanced | 035 | PII redaction and allowlisted telemetry. |
| Advanced | 036 | PostgreSQL lineage tables and object storage. |
| Advanced | 037 | Redis and ACL revision keys. |
| Advanced | 038 | PostgreSQL token ledger and OpenTelemetry. |
| Advanced | 039 | OpenTelemetry and Grafana. |
| Advanced | 040 | HTTP streaming and AbortController. |
| Advanced | 041 | JSON Schema and structured-output adapter. |
| Advanced | 042 | React and Playwright. |
| Advanced | 043 | moderation adapter and policy fixtures. |
| Advanced | 044 | OpenAI and Gemini SDK adapters with circuit breakers. |
| Advanced | 045 | Docker restricted containers and Trivy. |
| Advanced | 046 | OpenTelemetry Collector and Jaeger. |
| Advanced | 047 | Grafana and frozen cohort evaluation. |
| Advanced | 048 | OpenFeature and promptfoo. |
| Advanced | 049 | Alertmanager, Jaeger and incident ledger. |
| Advanced | 050 | NIST AI RMF, versioned model registry and ADR. |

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

[Language index](../README.md) · [Python category](../../python/03-principal-ai-systems-llmops/) · [Repository overview](../../README.md)
