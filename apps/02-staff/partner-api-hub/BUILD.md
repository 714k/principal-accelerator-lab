# Cómo construir Partner API Hub

**Hito 02 · Estado actual: scaffolded.** Estas instrucciones describen trabajo pendiente; el servidor inicial solo expone / y /health.

## Preparación

1. Lee el README de esta app y los ejercicios de apoyo en el orden listado. Ejecuta el baseline de cada ejercicio antes de llevar su mecanismo a la app.
2. Desde esta carpeta ejecuta `npm run check` y `npm start`. En otra terminal consulta `http://localhost:3102/health`. Crea `fixtures/` y `evidence/` dentro de esta app; no importes código ni datos de otra app.
3. Anota en `evidence/plan.md` responsables, versiones de contrato, límites de confianza y presupuestos de corrección, latencia y coste/calidad aplicables. Define la ventana de observación antes de medir.

## Orden de implementación

1. **Contrato y casos.** Escribe OpenAPI, esquema GraphQL y .proto para una entidad Partner; fija dos versiones consumidoras en fixtures separados.
2. **Primera función usable.** Implementa adaptadores REST, GraphQL y gRPC que compartan reglas de negocio internas, con autorización por partner y un panel local para invocarlos.
3. **Herramientas y pruebas.** Ejecuta los contratos de ambos consumidores y documenta qué cambio de campo admite cada protocolo antes de publicar una versión.
4. **Fallo y recuperación.** Rompe un campo consumido y prueba una petición sin autorización; corrige el contrato y vuelve a ejecutar ambos fixtures.
5. **Verificación final.** Ejecuta desde un estado limpio el caso correcto, el fallo y la recuperación con la misma entrada. Guarda comandos, versiones, salidas, métricas y una decisión técnica en `evidence/`. Completa los tres entregables del README.

## Cierre

- **Resultado exigido:** Two passing partner fixtures, a failing compatibility gate and an authorized recovery.
- Actualiza `../../TRACKER.csv` a `in_progress` al iniciar. Cambia a `done` solo si los entregables y el resultado exigido están respaldados por evidencia reproducible.
- Si una integración externa requiere credenciales o coste, ejecútala en un entorno desechable y conserva el modo local con fixtures propios.

[App](README.md) · [Orden general](../../WORKFLOW.md) · [Hito global](../../milestones/02-contracts-and-control.md)
