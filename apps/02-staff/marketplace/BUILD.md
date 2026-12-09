# Cómo construir Marketplace

**Hito 01 · Estado actual: scaffolded.** Estas instrucciones describen trabajo pendiente; el servidor inicial solo expone / y /health.

## Preparación

1. Lee el README de esta app y los ejercicios de apoyo en el orden listado. Ejecuta el baseline de cada ejercicio antes de llevar su mecanismo a la app.
2. Desde esta carpeta ejecuta `npm run check` y `npm start`. En otra terminal consulta `http://localhost:3101/health`. Crea `fixtures/` y `evidence/` dentro de esta app; no importes código ni datos de otra app.
3. Anota en `evidence/plan.md` responsables, versiones de contrato, límites de confianza y presupuestos de corrección, latencia y coste/calidad aplicables. Define la ventana de observación antes de medir.

## Orden de implementación

1. **Contrato y casos.** Define en src/contracts.ts Product, Cart, OrderV1 y OrderV2 con tenantId; crea fixtures para Checkout y Billing, incluidos contrato inválido y tenant ajeno.
2. **Primera función usable.** Implementa GET /catalog y POST /orders; guarda pedidos en un adaptador local de la propia app y añade una vista mínima de catálogo y carrito.
3. **Herramientas y pruebas.** Aplica validación en tiempo de ejecución, pruebas de contrato de ambas versiones y pruebas de navegador para la compra de cada tenant.
4. **Fallo y recuperación.** Rechaza una orden de otro tenant sin mutar datos, restaura un contrato compatible y repite las compras de ambos tenants.
5. **Verificación final.** Ejecuta desde un estado limpio el caso correcto, el fallo y la recuperación con la misma entrada. Guarda comandos, versiones, salidas, métricas y una decisión técnica en `evidence/`. Completa los tres entregables del README.

## Cierre

- **Resultado exigido:** Two independent tenants, one rejected cross-tenant write, and a successful retry after correction.
- Actualiza `../../TRACKER.csv` a `in_progress` al iniciar. Cambia a `done` solo si los entregables y el resultado exigido están respaldados por evidencia reproducible.
- Si una integración externa requiere credenciales o coste, ejecútala en un entorno desechable y conserva el modo local con fixtures propios.

[App](README.md) · [Orden general](../../WORKFLOW.md) · [Hito global](../../milestones/01-foundations.md)
