# Hito 01: Foundations

**Ejercicios guía:** 001–010 de cada categoría. Se construye la app mientras se resuelven los ejercicios; el número diez marca una revisión, no el inicio de la implementación.

| Área | App independiente | Entrega mínima verificable |
| --- | --- | --- |
| Staff Software Engineering | [Marketplace](../02-staff/marketplace/README.md) | Two independent tenants, one rejected cross-tenant write, and a successful retry after correction. |
| Platform Architecture | [Launchpad](../01-platform/launchpad/README.md) | Two independent service records, drift detection and a repeatable self-service command. |
| AI Product Engineering | [Eval Studio](../03-ai-product/eval-studio/README.md) | Frozen input manifest, cohort scores and a rejected then accepted promotion decision. |

## Secuencia sugerida dentro del hito

1. **Marketplace (staff).** Sigue su [guía de construcción](../02-staff/marketplace/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.
2. **Launchpad (platform).** Sigue su [guía de construcción](../01-platform/launchpad/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.
3. **Eval Studio (ai-product).** Sigue su [guía de construcción](../03-ai-product/eval-studio/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.

Las tres apps usan fixtures propios y no se llaman entre sí como requisito. Las conexiones por API o eventos son extensiones posteriores.

## Criterios para cerrar el hito

1. Cada app inicia con sus propios comandos y datos de prueba, sin importar código ni exigir que otra app esté activa.
2. Cada app implementa sus entregables, documenta contratos y responsables, y prueba el fallo y recuperación definidos en su README.
3. Se declaran presupuestos medibles antes de la prueba: corrección y latencia siempre; coste, confiabilidad o calidad de IA según el caso.
4. Los resultados reales, comandos, versiones, ventanas de observación y una decisión técnica quedan en evidence/ de cada app.
5. El [tracker](../TRACKER.csv) conserva cada app como scaffolded o in_progress hasta que su propia evidencia cumpla estos criterios. El hito se cierra cuando las tres filas están done.

[Todos los hitos](README.md) · [Índice de apps](../README.md)
