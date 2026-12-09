# Support Copilot

**Area:** AI Product Engineering · **Hito:** 04 · **Estado:** scaffolded

Grounded support answers with citations, abstention and cost controls.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3304 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Answer from authorized sources and display source spans.
2. Abstain or escalate when evidence is missing or contradictory.
3. Measure grounding, latency and token cost across Support cohorts.

- **Fallo a inyectar:** Inject an unsupported answer, prompt injection and stale citation.
- **Recuperación:** Block the unsafe answer and provide a grounded or abstaining response.
- **Evidencia de aceptación:** Citation and grounding checks pass with no unauthorized tool call.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [03/031](../../../exercises/03-principal-ai-systems-llmops/031-answer-citations-and-provenance/README.md) · [03/032](../../../exercises/03-principal-ai-systems-llmops/032-rag-retrieval-evaluation/README.md) · [03/033](../../../exercises/03-principal-ai-systems-llmops/033-rag-grounding-evaluation/README.md) · [03/034](../../../exercises/03-principal-ai-systems-llmops/034-prompt-injection-defense/README.md) · [03/038](../../../exercises/03-principal-ai-systems-llmops/038-token-and-cost-budgets/README.md) · [03/039](../../../exercises/03-principal-ai-systems-llmops/039-llm-latency-budgets/README.md).

[Hito global](../../milestones/04-retrieval-and-isolation.md) · [Área](../README.md) · [Índice de apps](../../README.md)
