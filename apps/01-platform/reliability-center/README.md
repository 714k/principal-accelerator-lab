# Reliability Center

**Area:** Platform Architecture · **Hito:** 02 · **Estado:** scaffolded

Service health, SLO and incident decision console.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3202 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Ingest route-level traces, metrics and logs for two services.
2. Calculate rolling SLIs, SLOs and error budgets.
3. Route actionable alerts to the owning service.

- **Fallo a inyectar:** Make one low-volume route fail while aggregate availability looks healthy.
- **Recuperación:** Detect the route regression, alert its owner and close the incident after the route recovers.
- **Evidencia de aceptación:** Per-route gate blocks an unsafe release and records the alert, mitigation and recovery windows.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [01/011](../../../exercises/01-principal-devops-platform-cicd/011-platform-slis-and-slos/README.md) · [01/012](../../../exercises/01-principal-devops-platform-cicd/012-operational-error-budgets/README.md) · [01/013](../../../exercises/01-principal-devops-platform-cicd/013-federated-observability/README.md) · [01/014](../../../exercises/01-principal-devops-platform-cicd/014-user-focused-alerting/README.md) · [01/015](../../../exercises/01-principal-devops-platform-cicd/015-telemetry-cardinality-and-cost/README.md).

[Hito global](../../milestones/02-contracts-and-control.md) · [Área](../README.md) · [Índice de apps](../../README.md)
