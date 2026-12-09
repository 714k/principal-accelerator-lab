# AI Trust Center

**Area:** AI Product Engineering · **Hito:** 05 · **Estado:** scaffolded

AI policy, telemetry, drift and incident review.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3305 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Validate structured outputs and apply versioned moderation policy.
2. Trace model, retrieval and tool stages without exposing private data.
3. Detect quality drift and coordinate a safe model rollback.

- **Fallo a inyectar:** Inject a malformed output, private-data leak attempt and degraded model canary.
- **Recuperación:** Reject unsafe output, redact evidence and restore the previous model version.
- **Evidencia de aceptación:** Policy decision, redacted trace, cohort eval and incident timeline support closure.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [03/041](../../../exercises/03-principal-ai-systems-llmops/041-structured-outputs-and-validation/README.md) · [03/043](../../../exercises/03-principal-ai-systems-llmops/043-moderation-and-content-policies/README.md) · [03/046](../../../exercises/03-principal-ai-systems-llmops/046-llm-observability-and-tracing/README.md) · [03/047](../../../exercises/03-principal-ai-systems-llmops/047-quality-drift-detection/README.md) · [03/048](../../../exercises/03-principal-ai-systems-llmops/048-progressive-model-rollout/README.md) · [03/049](../../../exercises/03-principal-ai-systems-llmops/049-ai-incident-response/README.md).

[Hito global](../../milestones/05-recovery-and-governance.md) · [Área](../README.md) · [Índice de apps](../../README.md)
