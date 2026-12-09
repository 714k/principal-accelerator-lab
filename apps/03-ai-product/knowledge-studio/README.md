# Knowledge Studio

**Area:** AI Product Engineering · **Milestone:** 03 · **Status:** scaffolded

Document ingestion and permission-aware hybrid retrieval.

## Independence

This package has its own package.json, port, and test scenarios. It runs without starting other apps and does not import their code. A future integration may use versioned HTTP contracts, but it is not required to complete this milestone. All application code and scripts use TypeScript/Node.js.

## Start

From this directory:

~~~bash
npm run check
npm start
~~~

Default port: 3303 (override with PORT). GET /health checks startup, and GET / identifies the scaffold. Product functionality remains to be implemented.

## Build sequence

Follow the [step-by-step guide](BUILD.md): preparation, contracts and fixtures, first feature, tools and tests, failure, recovery, and evidence. The [overall five-milestone sequence](../../WORKFLOW.md) shows when to start this app.

## Milestone deliverables

1. Ingest versioned documents with source lineage and ACL metadata.
2. Build lexical and vector indexes with versioned embeddings.
3. Measure retrieval quality and freshness on a frozen query set.

- **Failure to inject:** Inject an orphan chunk, stale document and cross-tenant retrieval candidate.
- **Recovery:** Quarantine bad content, refresh the index and return only authorized current sources.
- **Acceptance evidence:** Reproducible recall/ranking report and zero unauthorized retrieval results.

Save commands, versions, observations, and decisions in evidence/. Mark the [tracker](../../TRACKER.csv) as done only when the functionality, failure, and recovery are implemented and documented.

**Supporting exercises:** [03/024](../../../exercises/03-principal-ai-systems-llmops/024-rag-ingestion-design/README.md) · [03/025](../../../exercises/03-principal-ai-systems-llmops/025-rag-chunking-and-metadata/README.md) · [03/026](../../../exercises/03-principal-ai-systems-llmops/026-embedding-versioning/README.md) · [03/027](../../../exercises/03-principal-ai-systems-llmops/027-hybrid-search/README.md) · [03/029](../../../exercises/03-principal-ai-systems-llmops/029-rag-retrieval-permissions/README.md) · [03/030](../../../exercises/03-principal-ai-systems-llmops/030-index-freshness-and-invalidation/README.md).

[Global milestone](../../milestones/03-data-and-delivery.md) · [Area](../README.md) · [App index](../../README.md)
