# Cómo construir Fulfillment

**Hito 05 · Estado actual: scaffolded.** Estas instrucciones describen trabajo pendiente; el servidor inicial solo expone / y /health.

## Preparación

1. Lee el README de esta app y los ejercicios de apoyo en el orden listado. Ejecuta el baseline de cada ejercicio antes de llevar su mecanismo a la app.
2. Desde esta carpeta ejecuta `npm run check` y `npm start`. En otra terminal consulta `http://localhost:3105/health`. Crea `fixtures/` y `evidence/` dentro de esta app; no importes código ni datos de otra app.
3. Anota en `evidence/plan.md` responsables, versiones de contrato, límites de confianza y presupuestos de corrección, latencia y coste/calidad aplicables. Define la ventana de observación antes de medir.

## Orden de implementación

1. **Contrato y casos.** Define OrderCreatedV1, Shipment y ProcessingRecord; prepara cien eventos con duplicados y un evento inválido.
2. **Primera función usable.** Implementa worker, inbox y outbox transaccionales, más una vista de backlog y estado de envíos.
3. **Herramientas y pruebas.** Añade cola y ruta de recuperación de mensajes fallidos; registra idempotencia, latencia y longitud de cola.
4. **Fallo y recuperación.** Detén el worker después del commit y antes del acuse; reinicia, reproduce el mensaje y comprueba un solo envío por evento.
5. **Verificación final.** Ejecuta desde un estado limpio el caso correcto, el fallo y la recuperación con la misma entrada. Guarda comandos, versiones, salidas, métricas y una decisión técnica en `evidence/`. Completa los tres entregables del README.

## Cierre

- **Resultado exigido:** At least 100 events processed with one business effect per event and a documented recovery timeline.
- Actualiza `../../TRACKER.csv` a `in_progress` al iniciar. Cambia a `done` solo si los entregables y el resultado exigido están respaldados por evidencia reproducible.
- Si una integración externa requiere credenciales o coste, ejecútala en un entorno desechable y conserva el modo local con fixtures propios.

[App](README.md) · [Orden general](../../WORKFLOW.md) · [Hito global](../../milestones/05-recovery-and-governance.md)
