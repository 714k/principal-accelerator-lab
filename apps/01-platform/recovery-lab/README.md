# Recovery Lab

**Area:** Platform Architecture · **Hito:** 05 · **Estado:** scaffolded

Backup, failover and game-day coordination.

## Independencia

Este paquete tiene su propio package.json, puerto y escenarios de prueba. Se ejecuta sin iniciar otras apps y no importa código de ellas. Una integración futura puede consumir contratos HTTP versionados, pero no es requisito para completar este hito. Todo el código de aplicación y los scripts son TypeScript/Node.js.

## Inicio

Desde esta carpeta:

~~~bash
npm run check
npm start
~~~

Puerto por defecto: 3205 (se puede cambiar con PORT). GET /health comprueba el arranque y GET / identifica el scaffold. La funcionalidad del producto aún está pendiente.

## Orden para construirla

Sigue la [guía paso a paso](BUILD.md): preparación, contrato y fixtures, primera función, herramientas y pruebas, fallo, recuperación y evidencia. El [orden general de los cinco hitos](../../WORKFLOW.md) indica cuándo empezar esta app.

## Entregables del hito

1. Create an independently restorable data backup with a manifest.
2. Run a scoped fault injection and record RTO/RPO.
3. Coordinate service owners through an incident timeline.

- **Fallo a inyectar:** Remove the primary and corrupt one backup copy before restoration.
- **Recuperación:** Reject the corrupt copy, restore the valid one and return both consumers to service.
- **Evidencia de aceptación:** Verified restore, measured recovery and data-loss windows, and a reviewed incident record.

Guarda comandos, versiones, observaciones y decisiones en evidence/. Marca el [tracker](../../TRACKER.csv) como done solo cuando la funcionalidad, el fallo y la recuperación estén implementados y documentados.

**Ejercicios de apoyo:** [01/041](../../../exercises/01-principal-devops-platform-cicd/041-dns-and-service-discovery/README.md) · [01/042](../../../exercises/01-principal-devops-platform-cicd/042-certificate-and-pki-management/README.md) · [01/045](../../../exercises/01-principal-devops-platform-cicd/045-backups-and-verifiable-restoration/README.md) · [01/048](../../../exercises/01-principal-devops-platform-cicd/048-multi-team-incident-response/README.md) · [01/049](../../../exercises/01-principal-devops-platform-cicd/049-platform-war-game/README.md).

[Hito global](../../milestones/05-recovery-and-governance.md) · [Área](../README.md) · [Índice de apps](../../README.md)
