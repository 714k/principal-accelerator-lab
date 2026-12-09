# Knowledge Studio

**Area:** AI Product Engineering · **Hito:** 03 · **Estado:** scaffolded

Document ingestion and permission-aware hybrid retrieval.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3303 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Ingest versioned documents with source lineage and ACL metadata.
2. Build lexical and vector indexes with versioned embeddings.
3. Measure retrieval quality and freshness on a frozen query set.

- **Fallo a inyectar:** Inject an orphan chunk, stale document and cross-tenant retrieval candidate.
- **Recuperación:** Quarantine bad content, refresh the index and return only authorized current sources.
- **Evidencia de aceptación:** Reproducible recall/ranking report and zero unauthorized retrieval results.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [03/024](../../../exercises/03-principal-ai-systems-llmops/024-rag-ingestion-design/README.md) · [03/025](../../../exercises/03-principal-ai-systems-llmops/025-rag-chunking-and-metadata/README.md) · [03/026](../../../exercises/03-principal-ai-systems-llmops/026-embedding-versioning/README.md) · [03/027](../../../exercises/03-principal-ai-systems-llmops/027-hybrid-search/README.md) · [03/029](../../../exercises/03-principal-ai-systems-llmops/029-rag-retrieval-permissions/README.md) · [03/030](../../../exercises/03-principal-ai-systems-llmops/030-index-freshness-and-invalidation/README.md).

[Hito global](../../milestones/03-data-and-delivery.md) · [Área](../README.md) · [Índice de apps](../../README.md)
