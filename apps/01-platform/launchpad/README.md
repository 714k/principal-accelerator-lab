# Launchpad

**Area:** Platform Architecture · **Hito:** 01 · **Estado:** scaffolded

Self-service developer portal and service catalog.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3201 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Catalog two service owners and their versioned contracts.
2. Generate a service from a documented golden-path template.
3. Preview managed-field drift before applying a template update.

- **Fallo a inyectar:** Reject an unknown owner and a manually changed platform-owned field.
- **Recuperación:** Correct the catalog or template and provision a valid service without affecting the other owner.
- **Evidencia de aceptación:** Two independent service records, drift detection and a repeatable self-service command.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [01/001](../../../exercises/01-principal-devops-platform-cicd/001-internal-platform-as-a-product/README.md) · [01/002](../../../exercises/01-principal-devops-platform-cicd/002-multi-team-golden-paths/README.md) · [01/003](../../../exercises/01-principal-devops-platform-cicd/003-platform-contracts-and-apis/README.md) · [01/004](../../../exercises/01-principal-devops-platform-cicd/004-tenancy-and-isolation/README.md) · [01/007](../../../exercises/01-principal-devops-platform-cicd/007-control-plane-continuity/README.md).

[Hito global](../../milestones/01-foundations.md) · [Área](../README.md) · [Índice de apps](../../README.md)
