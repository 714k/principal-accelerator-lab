# Cómo construir Knowledge Studio

**Hito 03 · Estado actual: scaffolded.** Estas instrucciones describen trabajo pendiente; el servidor inicial solo expone / y /health.

## Preparación

1. Lee el README de esta app y los ejercicios de apoyo en el orden listado. Ejecuta el baseline de cada ejercicio antes de llevar su mecanismo a la app.
2. Desde esta carpeta ejecuta `npm run check` y `npm start`. En otra terminal consulta `http://localhost:3303/health`. Crea `fixtures/` y `evidence/` dentro de esta app; no importes código ni datos de otra app.
3. Anota en `evidence/plan.md` responsables, versiones de contrato, límites de confianza y presupuestos de corrección, latencia y coste/calidad aplicables. Define la ventana de observación antes de medir.

## Orden de implementación

1. **Contrato y casos.** Define Document, Chunk, SourceRevision y ACL; prepara documentos de dos tenants y un conjunto fijo de consultas.
2. **Primera función usable.** Implementa ingesta con cuarentena y búsqueda léxica/vectorial; conserva versiones de embedding e índice.
3. **Herramientas y pruebas.** Evalúa recall, ranking y frescura con datos congelados; aplica ACL antes de mostrar cualquier resultado.
4. **Fallo y recuperación.** Inyecta chunk huérfano, fuente obsoleta y candidato ajeno; refresca el índice y verifica cero resultados no autorizados.
5. **Verificación final.** Ejecuta desde un estado limpio el caso correcto, el fallo y la recuperación con la misma entrada. Guarda comandos, versiones, salidas, métricas y una decisión técnica en `evidence/`. Completa los tres entregables del README.

## Cierre

- **Resultado exigido:** Reproducible recall/ranking report and zero unauthorized retrieval results.
- Actualiza `../../TRACKER.csv` a `in_progress` al iniciar. Cambia a `done` solo si los entregables y el resultado exigido están respaldados por evidencia reproducible.
- Si una integración externa requiere credenciales o coste, ejecútala en un entorno desechable y conserva el modo local con fixtures propios.

[App](README.md) · [Orden general](../../WORKFLOW.md) · [Hito global](../../milestones/03-data-and-delivery.md)
