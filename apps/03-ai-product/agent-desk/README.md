# Agent Desk

**Area:** AI Product Engineering · **Hito:** 02 · **Estado:** scaffolded

Bounded task automation with authorized tools and human approval.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3302 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Run a bounded agent workflow with explicit time and cost limits.
2. Expose a versioned tool contract through MCP.
3. Require user-scoped authorization and human approval for a sensitive action.

- **Fallo a inyectar:** Inject a model-requested privilege escalation and an expired approval.
- **Recuperación:** Deny both attempts and complete a fresh authorized task after approval.
- **Evidencia de aceptación:** Trace, approval record and tool audit show no unauthorized effect.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [03/011](../../../exercises/03-principal-ai-systems-llmops/011-agents-with-operational-limits/README.md) · [03/014](../../../exercises/03-principal-ai-systems-llmops/014-workflow-state-and-recovery/README.md) · [03/016](../../../exercises/03-principal-ai-systems-llmops/016-tool-authorization/README.md) · [03/017](../../../exercises/03-principal-ai-systems-llmops/017-human-approval-of-actions/README.md) · [03/018](../../../exercises/03-principal-ai-systems-llmops/018-mcp-protocol-and-contracts/README.md) · [03/020](../../../exercises/03-principal-ai-systems-llmops/020-mcp-server-security/README.md).

[Hito global](../../milestones/02-contracts-and-control.md) · [Área](../README.md) · [Índice de apps](../../README.md)
