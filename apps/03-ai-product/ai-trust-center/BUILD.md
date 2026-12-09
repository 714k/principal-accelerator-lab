# Cómo construir AI Trust Center

**Hito 05 · Estado actual: scaffolded.** Estas instrucciones describen trabajo pendiente; el servidor inicial solo expone / y /health.

## Preparación

1. Lee el README de esta app y los ejercicios de apoyo en el orden listado. Ejecuta el baseline de cada ejercicio antes de llevar su mecanismo a la app.
2. Desde esta carpeta ejecuta `npm run check` y `npm start`. En otra terminal consulta `http://localhost:3305/health`. Crea `fixtures/` y `evidence/` dentro de esta app; no importes código ni datos de otra app.
3. Anota en `evidence/plan.md` responsables, versiones de contrato, límites de confianza y presupuestos de corrección, latencia y coste/calidad aplicables. Define la ventana de observación antes de medir.

## Orden de implementación

1. **Contrato y casos.** Define PolicyVersion, ModerationDecision, TraceSummary e Incident; prepara casos de salida malformada y datos privados.
2. **Primera función usable.** Implementa revisión de salidas estructuradas, moderación y vista de incidentes con trazas redactadas.
3. **Herramientas y pruebas.** Ejecuta evaluación por cohortes y canary de modelo con un flag reversible; registra versiones y decisión de política.
4. **Fallo y recuperación.** Degrada el canary e intenta filtrar datos; rechaza la salida, redacta evidencia y vuelve al modelo anterior.
5. **Verificación final.** Ejecuta desde un estado limpio el caso correcto, el fallo y la recuperación con la misma entrada. Guarda comandos, versiones, salidas, métricas y una decisión técnica en `evidence/`. Completa los tres entregables del README.

## Cierre

- **Resultado exigido:** Policy decision, redacted trace, cohort eval and incident timeline support closure.
- Actualiza `../../TRACKER.csv` a `in_progress` al iniciar. Cambia a `done` solo si los entregables y el resultado exigido están respaldados por evidencia reproducible.
- Si una integración externa requiere credenciales o coste, ejecútala en un entorno desechable y conserva el modo local con fixtures propios.

[App](README.md) · [Orden general](../../WORKFLOW.md) · [Hito global](../../milestones/05-recovery-and-governance.md)
