# Eval Studio

**Area:** AI Product Engineering · **Hito:** 01 · **Estado:** scaffolded

Offline model and prompt comparison for Support and Sales.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3301 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Register a versioned prompt, data set and recorded model output.
2. Evaluate quality, latency and cost by cohort.
3. Gate a model or prompt promotion on predeclared thresholds.

- **Fallo a inyectar:** Introduce a Support regression hidden by aggregate improvement.
- **Recuperación:** Keep the previous version active and rerun the corrected candidate on identical cases.
- **Evidencia de aceptación:** Frozen input manifest, cohort scores and a rejected then accepted promotion decision.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [03/001](../../../exercises/03-principal-ai-systems-llmops/001-multi-team-ai-platform/README.md) · [03/002](../../../exercises/03-principal-ai-systems-llmops/002-model-gateway/README.md) · [03/003](../../../exercises/03-principal-ai-systems-llmops/003-model-selection-and-evaluation/README.md) · [03/004](../../../exercises/03-principal-ai-systems-llmops/004-prompt-versioning/README.md) · [03/005](../../../exercises/03-principal-ai-systems-llmops/005-reproducible-offline-evaluation/README.md) · [03/006](../../../exercises/03-principal-ai-systems-llmops/006-online-evaluation-and-experimentation/README.md).

[Hito global](../../milestones/01-foundations.md) · [Área](../README.md) · [Índice de apps](../../README.md)
