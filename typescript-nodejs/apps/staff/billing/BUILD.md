# Cómo construir Billing

**Hito 03 · Estado actual: scaffolded.** Estas instrucciones describen trabajo pendiente; el servidor inicial solo expone / y /health.

## Preparación

1. Lee el README de esta app y los ejercicios de apoyo en el orden listado. Ejecuta el baseline de cada ejercicio antes de llevar su mecanismo a la app.
2. Desde esta carpeta ejecuta `npm run check` y `npm start`. En otra terminal consulta `http://localhost:3103/health`. Crea `fixtures/` y `evidence/` dentro de esta app; no importes código ni datos de otra app.
3. Anota en `evidence/plan.md` responsables, versiones de contrato, límites de confianza y presupuestos de corrección, latencia y coste/calidad aplicables. Define la ventana de observación antes de medir.

## Orden de implementación

1. **Contrato y casos.** Define Subscription, Invoice y PaymentEvent en src/contracts.ts; crea eventos repetidos y registros iniciales de dos tenants.
2. **Primera función usable.** Implementa una transacción para crear la factura y guardar su clave de idempotencia; añade endpoints de suscripción y consulta de facturas.
3. **Herramientas y pruebas.** Añade la interfaz de facturación, autorización del tenant y migración expand-contract compatible con clientes viejos.
4. **Fallo y recuperación.** Reproduce un evento duplicado y falla la migración; verifica una factura por clave y recupera la lectura antigua.
5. **Verificación final.** Ejecuta desde un estado limpio el caso correcto, el fallo y la recuperación con la misma entrada. Guarda comandos, versiones, salidas, métricas y una decisión técnica en `evidence/`. Completa los tres entregables del README.

## Cierre

- **Resultado exigido:** One invoice per idempotency key and a successful rollback with old clients still reading.
- Actualiza `../../TRACKER.csv` a `in_progress` al iniciar. Cambia a `done` solo si los entregables y el resultado exigido están respaldados por evidencia reproducible.
- Si una integración externa requiere credenciales o coste, ejecútala en un entorno desechable y conserva el modo local con fixtures propios.

[App](README.md) · [Orden general](../../WORKFLOW.md) · [Hito global](../../milestones/03-data-and-delivery.md)
