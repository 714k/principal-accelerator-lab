# Cómo construir Operations Workspace

**Hito 04 · Estado actual: scaffolded.** Estas instrucciones describen trabajo pendiente; el servidor inicial solo expone / y /health.

## Preparación

1. Lee el README de esta app y los ejercicios de apoyo en el orden listado. Ejecuta el baseline de cada ejercicio antes de llevar su mecanismo a la app.
2. Desde esta carpeta ejecuta `npm run check` y `npm start`. En otra terminal consulta `http://localhost:3104/health`. Crea `fixtures/` y `evidence/` dentro de esta app; no importes código ni datos de otra app.
3. Anota en `evidence/plan.md` responsables, versiones de contrato, límites de confianza y presupuestos de corrección, latencia y coste/calidad aplicables. Define la ventana de observación antes de medir.

## Orden de implementación

1. **Contrato y casos.** Define Case, SearchFilter y Draft con propietario; prepara al menos mil casos locales y dos cuentas de prueba.
2. **Primera función usable.** Implementa tabla paginada, búsqueda con cancelación de solicitudes anteriores y formulario con borrador persistente.
3. **Herramientas y pruebas.** Añade pruebas con Playwright de teclado, tabla, búsqueda, desconexión y conflicto entre pestañas.
4. **Fallo y recuperación.** Haz llegar una respuesta de búsqueda vieja después de una nueva y provoca un conflicto offline; conserva la respuesta vigente y reconcilia el borrador una sola vez.
5. **Verificación final.** Ejecuta desde un estado limpio el caso correcto, el fallo y la recuperación con la misma entrada. Guarda comandos, versiones, salidas, métricas y una decisión técnica en `evidence/`. Completa los tres entregables del README.

## Cierre

- **Resultado exigido:** No stale overwrite, duplicate row or lost draft across the failure and recovery run.
- Actualiza `../../TRACKER.csv` a `in_progress` al iniciar. Cambia a `done` solo si los entregables y el resultado exigido están respaldados por evidencia reproducible.
- Si una integración externa requiere credenciales o coste, ejecútala en un entorno desechable y conserva el modo local con fixtures propios.

[App](README.md) · [Orden general](../../WORKFLOW.md) · [Hito global](../../milestones/04-retrieval-and-isolation.md)
