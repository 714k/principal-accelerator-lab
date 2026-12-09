# Cómo construir Eval Studio

**Hito 01 · Estado actual: scaffolded.** Estas instrucciones describen trabajo pendiente; el servidor inicial solo expone / y /health.

## Preparación

1. Lee el README de esta app y los ejercicios de apoyo en el orden listado. Ejecuta el baseline de cada ejercicio antes de llevar su mecanismo a la app.
2. Desde esta carpeta ejecuta `npm run check` y `npm start`. En otra terminal consulta `http://localhost:3301/health`. Crea `fixtures/` y `evidence/` dentro de esta app; no importes código ni datos de otra app.
3. Anota en `evidence/plan.md` responsables, versiones de contrato, límites de confianza y presupuestos de corrección, latencia y coste/calidad aplicables. Define la ventana de observación antes de medir.

## Orden de implementación

1. **Contrato y casos.** Congela dos cohortes Support/Sales, prompts versionados y salidas grabadas; define criterios y umbrales antes de puntuar.
2. **Primera función usable.** Implementa importación, ejecución offline y comparación por cohorte con manifiesto de versiones y digest.
3. **Herramientas y pruebas.** Añade evaluaciones automatizadas y revisión humana para los casos críticos; muestra calidad, latencia y coste por candidato.
4. **Fallo y recuperación.** Introduce una regresión de Support escondida por el promedio; bloquea la promoción y repite la evaluación con el candidato corregido.
5. **Verificación final.** Ejecuta desde un estado limpio el caso correcto, el fallo y la recuperación con la misma entrada. Guarda comandos, versiones, salidas, métricas y una decisión técnica en `evidence/`. Completa los tres entregables del README.

## Cierre

- **Resultado exigido:** Frozen input manifest, cohort scores and a rejected then accepted promotion decision.
- Actualiza `../../TRACKER.csv` a `in_progress` al iniciar. Cambia a `done` solo si los entregables y el resultado exigido están respaldados por evidencia reproducible.
- Si una integración externa requiere credenciales o coste, ejecútala en un entorno desechable y conserva el modo local con fixtures propios.

[App](README.md) · [Orden general](../../WORKFLOW.md) · [Hito global](../../milestones/01-foundations.md)
