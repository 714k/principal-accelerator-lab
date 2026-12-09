# Hito 04: Retrieval and isolation

**Ejercicios guía:** 031–040 de cada categoría. Se construye la app mientras se resuelven los ejercicios; el número diez marca una revisión, no el inicio de la implementación.

| Área | App independiente | Entrega mínima verificable |
| --- | --- | --- |
| Staff Software Engineering | [Operations Workspace](../02-staff/operations-workspace/README.md) | No stale overwrite, duplicate row or lost draft across the failure and recovery run. |
| Platform Architecture | [Environment Broker](../01-platform/environment-broker/README.md) | Two isolated tenants, an actual policy rejection and a drift-to-recovery record. |
| AI Product Engineering | [Support Copilot](../03-ai-product/support-copilot/README.md) | Citation and grounding checks pass with no unauthorized tool call. |

## Secuencia sugerida dentro del hito

1. **Operations Workspace (staff).** Sigue su [guía de construcción](../02-staff/operations-workspace/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.
2. **Environment Broker (platform).** Sigue su [guía de construcción](../01-platform/environment-broker/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.
3. **Support Copilot (ai-product).** Sigue su [guía de construcción](../03-ai-product/support-copilot/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.

Las tres apps usan fixtures propios y no se llaman entre sí como requisito. Las conexiones por API o eventos son extensiones posteriores.

## Criterios para cerrar el hito

1. Cada app inicia con sus propios comandos y datos de prueba, sin importar código ni exigir que otra app esté activa.
2. Cada app implementa sus entregables, documenta contratos y responsables, y prueba el fallo y recuperación definidos en su README.
3. Se declaran presupuestos medibles antes de la prueba: corrección y latencia siempre; coste, confiabilidad o calidad de IA según el caso.
4. Los resultados reales, comandos, versiones, ventanas de observación y una decisión técnica quedan en evidence/ de cada app.
5. El [tracker](../TRACKER.csv) conserva cada app como scaffolded o in_progress hasta que su propia evidencia cumpla estos criterios. El hito se cierra cuando las tres filas están done.

[Todos los hitos](README.md) · [Índice de apps](../README.md)
