# Fulfillment

**Area:** Staff Software Engineering · **Hito:** 05 · **Estado:** scaffolded

Order preparation, shipment state and event-driven worker operations.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3105 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Consume versioned order events and persist shipment state.
2. Use inbox/outbox records for idempotent processing.
3. Expose an operator view for backlog, failures and replays.

- **Fallo a inyectar:** Crash after committing an effect but before acknowledging its event.
- **Recuperación:** Replay the event and drain a dead-letter case without duplicating shipment state.
- **Evidencia de aceptación:** At least 100 events processed with one business effect per event and a documented recovery timeline.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [01/046](../../../exercises/01-principal-devops-platform-cicd/046-reliable-asynchronous-processing/README.md) · [01/048](../../../exercises/01-principal-devops-platform-cicd/048-multi-team-incident-response/README.md) · [02/041](../../../exercises/02-principal-frontend-architecture/041-frontend-continuous-delivery/README.md) · [02/044](../../../exercises/02-principal-frontend-architecture/044-client-error-management/README.md) · [02/050](../../../exercises/02-principal-frontend-architecture/050-frontend-platform-evolution/README.md).

[Hito global](../../milestones/05-recovery-and-governance.md) · [Área](../README.md) · [Índice de apps](../../README.md)
