# Cómo construir Reliability Center

**Hito 02 · Estado actual: scaffolded.** Estas instrucciones describen trabajo pendiente; el servidor inicial solo expone / y /health.

## Preparación

1. Lee el README de esta app y los ejercicios de apoyo en el orden listado. Ejecuta el baseline de cada ejercicio antes de llevar su mecanismo a la app.
2. Desde esta carpeta ejecuta `npm run check` y `npm start`. En otra terminal consulta `http://localhost:3202/health`. Crea `fixtures/` y `evidence/` dentro de esta app; no importes código ni datos de otra app.
3. Anota en `evidence/plan.md` responsables, versiones de contrato, límites de confianza y presupuestos de corrección, latencia y coste/calidad aplicables. Define la ventana de observación antes de medir.

## Orden de implementación

1. **Contrato y casos.** Define evento de petición, ruta, propietario, ventana y SLO; declara umbrales distintos para Checkout y Billing.
2. **Primera función usable.** Implementa cálculo de SLI y presupuesto de error por ruta, más vista de alertas y línea temporal del incidente.
3. **Herramientas y pruebas.** Integra OpenTelemetry, Prometheus, Grafana y Alertmanager con datos reales o un emisor local controlado.
4. **Fallo y recuperación.** Falla una ruta de poco tráfico; demuestra que la alerta y el gate la detectan aunque la disponibilidad agregada parezca sana.
5. **Verificación final.** Ejecuta desde un estado limpio el caso correcto, el fallo y la recuperación con la misma entrada. Guarda comandos, versiones, salidas, métricas y una decisión técnica en `evidence/`. Completa los tres entregables del README.

## Cierre

- **Resultado exigido:** Per-route gate blocks an unsafe release and records the alert, mitigation and recovery windows.
- Actualiza `../../TRACKER.csv` a `in_progress` al iniciar. Cambia a `done` solo si los entregables y el resultado exigido están respaldados por evidencia reproducible.
- Si una integración externa requiere credenciales o coste, ejecútala en un entorno desechable y conserva el modo local con fixtures propios.

[App](README.md) · [Orden general](../../WORKFLOW.md) · [Hito global](../../milestones/02-contracts-and-control.md)
