# Marketplace

**Area:** Staff Software Engineering · **Hito:** 01 · **Estado:** scaffolded

Two-tenant product catalog, cart and order workflow.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3101 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Serve two tenant catalogs and accept a versioned order request.
2. Keep tenant data isolated while v1 and v2 clients coexist.
3. Document ownership, API contracts and a rollback trigger.

- **Fallo a inyectar:** Reject a cross-tenant order and an incompatible client contract without changing stored orders.
- **Recuperación:** Restore a compatible contract and complete an order for each tenant.
- **Evidencia de aceptación:** Two independent tenants, one rejected cross-tenant write, and a successful retry after correction.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [02/001](../../../exercises/02-principal-frontend-architecture/001-multi-team-frontend-platform/README.md) · [02/003](../../../exercises/02-principal-frontend-architecture/003-shell-module-contracts/README.md) · [02/005](../../../exercises/02-principal-frontend-architecture/005-frontend-dependency-governance/README.md) · [02/008](../../../exercises/02-principal-frontend-architecture/008-design-system-as-a-product/README.md) · [01/003](../../../exercises/01-principal-devops-platform-cicd/003-platform-contracts-and-apis/README.md).

[Hito global](../../milestones/01-foundations.md) · [Área](../README.md) · [Índice de apps](../../README.md)
