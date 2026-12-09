# Billing

**Area:** Staff Software Engineering · **Hito:** 03 · **Estado:** scaffolded

Subscriptions, invoices and a tenant-aware billing dashboard.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3103 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Create subscription and invoice records in a transactional store.
2. Enforce idempotent invoice creation across retries.
3. Measure authorization, privacy and browser performance for both tenants.

- **Fallo a inyectar:** Inject a duplicate payment event and a failed data migration without a duplicate invoice.
- **Recuperación:** Replay the event safely and complete an expand-contract migration.
- **Evidencia de aceptación:** One invoice per idempotency key and a successful rollback with old clients still reading.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [01/028](../../../exercises/01-principal-devops-platform-cicd/028-blue-green-deployments/README.md) · [01/029](../../../exercises/01-principal-devops-platform-cicd/029-expand-contract-data-migrations/README.md) · [01/030](../../../exercises/01-principal-devops-platform-cicd/030-feature-flag-governance/README.md) · [02/021](../../../exercises/02-principal-frontend-architecture/021-ui-authorization-and-capabilities/README.md) · [02/026](../../../exercises/02-principal-frontend-architecture/026-web-performance-budgets/README.md).

[Hito global](../../milestones/03-data-and-delivery.md) · [Área](../README.md) · [Índice de apps](../../README.md)
