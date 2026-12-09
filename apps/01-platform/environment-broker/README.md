# Environment Broker

**Area:** Platform Architecture · **Hito:** 04 · **Estado:** scaffolded

Tenant-scoped environment requests and desired-state reconciliation.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3204 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Render and validate a versioned environment request.
2. Apply tenant isolation, resource quotas and network policy.
3. Reconcile desired state through a GitOps workflow.

- **Fallo a inyectar:** Reject a cross-tenant resource request and an invalid or stale desired generation.
- **Recuperación:** Restore the controller and reconcile only the affected tenant.
- **Evidencia de aceptación:** Two isolated tenants, an actual policy rejection and a drift-to-recovery record.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [01/031](../../../exercises/01-principal-devops-platform-cicd/031-gitops-and-reconciliation/README.md) · [01/032](../../../exercises/01-principal-devops-platform-cicd/032-multi-environment-configuration/README.md) · [01/035](../../../exercises/01-principal-devops-platform-cicd/035-kubernetes-cluster-design/README.md) · [01/036](../../../exercises/01-principal-devops-platform-cicd/036-kubernetes-admission-policies/README.md) · [01/039](../../../exercises/01-principal-devops-platform-cicd/039-platform-networking-and-segmentation/README.md).

[Hito global](../../milestones/04-retrieval-and-isolation.md) · [Área](../README.md) · [Índice de apps](../../README.md)
