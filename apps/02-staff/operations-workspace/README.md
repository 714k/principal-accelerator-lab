# Operations Workspace

**Area:** Staff Software Engineering · **Hito:** 04 · **Estado:** scaffolded

Searchable operations queue with forms, tables and offline drafts.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3104 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Provide paginated tables and filtered search over a seeded data set.
2. Preserve a draft through navigation and temporary disconnection.
3. Exercise browser, accessibility and visual regression checks.

- **Fallo a inyectar:** Inject a stale search response and an offline replay conflict.
- **Recuperación:** Show the latest authorized result and reconcile the saved draft once.
- **Evidencia de aceptación:** No stale overwrite, duplicate row or lost draft across the failure and recovery run.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [02/032](../../../exercises/02-principal-frontend-architecture/032-navigation-resilience/README.md) · [02/033](../../../exercises/02-principal-frontend-architecture/033-offline-design-and-synchronization/README.md) · [02/034](../../../exercises/02-principal-frontend-architecture/034-distributed-forms/README.md) · [02/036](../../../exercises/02-principal-frontend-architecture/036-scalable-table-architecture/README.md) · [02/037](../../../exercises/02-principal-frontend-architecture/037-search-and-complex-filters/README.md) · [02/040](../../../exercises/02-principal-frontend-architecture/040-continuous-accessibility-testing/README.md).

[Hito global](../../milestones/04-retrieval-and-isolation.md) · [Área](../README.md) · [Índice de apps](../../README.md)
