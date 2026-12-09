# Hito 02: Contracts and control

**Ejercicios guía:** 011–020 de cada categoría. Se construye la app mientras se resuelven los ejercicios; el número diez marca una revisión, no el inicio de la implementación.

| Área | App independiente | Entrega mínima verificable |
| --- | --- | --- |
| Staff Software Engineering | [Partner API Hub](../02-staff/partner-api-hub/README.md) | Two passing partner fixtures, a failing compatibility gate and an authorized recovery. |
| Platform Architecture | [Reliability Center](../01-platform/reliability-center/README.md) | Per-route gate blocks an unsafe release and records the alert, mitigation and recovery windows. |
| AI Product Engineering | [Agent Desk](../03-ai-product/agent-desk/README.md) | Trace, approval record and tool audit show no unauthorized effect. |

## Secuencia sugerida dentro del hito

1. **Partner API Hub (staff).** Sigue su [guía de construcción](../02-staff/partner-api-hub/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.
2. **Reliability Center (platform).** Sigue su [guía de construcción](../01-platform/reliability-center/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.
3. **Agent Desk (ai-product).** Sigue su [guía de construcción](../03-ai-product/agent-desk/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.

Las tres apps usan fixtures propios y no se llaman entre sí como requisito. Las conexiones por API o eventos son extensiones posteriores.

## Criterios para cerrar el hito

1. Cada app inicia con sus propios comandos y datos de prueba, sin importar código ni exigir que otra app esté activa.
2. Cada app implementa sus entregables, documenta contratos y responsables, y prueba el fallo y recuperación definidos en su README.
3. Se declaran presupuestos medibles antes de la prueba: corrección y latencia siempre; coste, confiabilidad o calidad de IA según el caso.
4. Los resultados reales, comandos, versiones, ventanas de observación y una decisión técnica quedan en evidence/ de cada app.
5. El [tracker](../TRACKER.csv) conserva cada app como scaffolded o in_progress hasta que su propia evidencia cumpla estos criterios. El hito se cierra cuando las tres filas están done.

[Todos los hitos](README.md) · [Índice de apps](../README.md)
