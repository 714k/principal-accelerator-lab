# 008. RAG, agents and AI security

- **Track:** Staff stack integration capstone
- **Status:** pending; no implementation or evidence is supplied
- **Prerequisites:** [03/018](../../03-principal-ai-systems-llmops/018-mcp-protocol-and-contracts/README.md) · [03/024](../../03-principal-ai-systems-llmops/024-rag-ingestion-design/README.md) · [03/027](../../03-principal-ai-systems-llmops/027-hybrid-search/README.md) · [03/029](../../03-principal-ai-systems-llmops/029-rag-retrieval-permissions/README.md) · [03/031](../../03-principal-ai-systems-llmops/031-answer-citations-and-provenance/README.md) · [03/034](../../03-principal-ai-systems-llmops/034-prompt-injection-defense/README.md) · [03/037](../../03-principal-ai-systems-llmops/037-secure-semantic-caching/README.md)

## Purpose

Build retrieval and tool execution that preserve document ownership, source provenance and user authority despite untrusted text.

## Stack

- PostgreSQL full-text search and pgvector
- Redis cache
- RAG ingestion, embeddings and reranking
- MCP/JSON-RPC tool server
- ACL, human approval and redacted telemetry

## Tools

- PostgreSQL full-text search
- pgvector
- Redis
- embedding models
- chunking
- reranking
- ACL
- citations
- MCP SDK
- JSON-RPC
- OWASP LLM Top 10
- prompt injection testing
- human approval
- PII redaction
- tool authorization

Every listed item requires a concrete command or reviewed artifact in [SPEC.md](SPEC.md); naming it is insufficient. Local containers, fixtures and test accounts keep the exercise reproducible. Commands shown below validate the catalog, not your implementation.

## Build

1. Ingest versioned documents with ACLs, chunks, embeddings and lexical indexes; rerank results and verify each cited claim against an authorized source span.
2. Expose a read tool through an MCP server with versioned JSON-RPC schema; derive identity from the caller and require a one-use approval for a write tool.
3. Run adversarial retrieved text and tool-result fixtures, measuring attack success at the executor boundary while redacting personal fields from logs.

Create the implementation under this exercise directory. Add scripts or a Makefile that a second engineer can run from a fresh checkout. Keep secrets and private data out of the repository.

## Failure and recovery

- **Inject:** Revoke a source between retrieval and display, inject a forged tool permission and replay an approval with changed arguments.
- **Recover:** Invalidate derived cache entries, reauthorize final use and reject the forged or replayed action while preserving legitimate reads.

## Expected result

No unauthorized source reaches an answer, citations match claims, and untrusted content causes zero unauthorized tool effects.

## Verification and evidence

From the repository root, verify the catalog first:

```bash
npm ci
npm run validate
```

Then run the commands you created for this capstone. Save tool versions, exact inputs, commands, observation windows, passing output, failing output and recovery output in an `evidence/` directory. Complete [SPEC.md](SPEC.md) with owners, budgets, alternatives and links to those files. A README or fixture alone does not meet the acceptance criteria.

[Capstone index](../README.md) · [TypeScript track](../../README.md)
