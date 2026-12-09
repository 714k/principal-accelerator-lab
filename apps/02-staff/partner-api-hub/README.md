# Partner API Hub

**Area:** Staff Software Engineering · **Hito:** 02 · **Estado:** scaffolded

Versioned partner-facing contracts and a browser integration console.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3102 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Expose REST/OpenAPI, GraphQL and gRPC contracts for a partner fixture.
2. Run consumer compatibility checks for two partner versions.
3. Require authenticated access and record contract decisions.

- **Fallo a inyectar:** Block a breaking field change and an unauthorized partner request.
- **Recuperación:** Restore compatible contracts and prove both partner versions work.
- **Evidencia de aceptación:** Two passing partner fixtures, a failing compatibility gate and an authorized recovery.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [02/015](../../../exercises/02-principal-frontend-architecture/015-frontend-api-contracts/README.md) · [02/016](../../../exercises/02-principal-frontend-architecture/016-backend-for-frontend/README.md) · [02/017](../../../exercises/02-principal-frontend-architecture/017-federated-graphql-and-clients/README.md) · [02/020](../../../exercises/02-principal-frontend-architecture/020-frontend-authentication-and-sessions/README.md) · [01/025](../../../exercises/01-principal-devops-platform-cicd/025-contract-testing-in-ci/README.md).

[Hito global](../../milestones/02-contracts-and-control.md) · [Área](../README.md) · [Índice de apps](../../README.md)
