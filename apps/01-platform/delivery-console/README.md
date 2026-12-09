# Delivery Console

**Area:** Platform Architecture · **Hito:** 03 · **Estado:** scaffolded

Artifact build, policy and progressive deployment control.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3203 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Build and identify an immutable container artifact.
2. Verify dependency inventory, signature and release policy.
3. Promote a canary from predeclared SLO measurements.

- **Fallo a inyectar:** Reject a tampered artifact and abort a canary with a failing SLO window.
- **Recuperación:** Restore the prior signed digest and stable traffic without a new build.
- **Evidencia de aceptación:** Digest, verification result, canary decision and rollback command are reproducible.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [01/021](../../../exercises/01-principal-devops-platform-cicd/021-software-supply-chain/README.md) · [01/022](../../../exercises/01-principal-devops-platform-cicd/022-reproducible-builds/README.md) · [01/024](../../../exercises/01-principal-devops-platform-cicd/024-scalable-integration-pipeline/README.md) · [01/026](../../../exercises/01-principal-devops-platform-cicd/026-immutable-artifact-promotion/README.md) · [01/027](../../../exercises/01-principal-devops-platform-cicd/027-slo-based-canary-deployments/README.md) · [01/030](../../../exercises/01-principal-devops-platform-cicd/030-feature-flag-governance/README.md).

[Hito global](../../milestones/03-data-and-delivery.md) · [Área](../README.md) · [Índice de apps](../../README.md)
