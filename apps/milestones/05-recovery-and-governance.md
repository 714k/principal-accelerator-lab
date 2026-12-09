# Hito 05: Recovery and governance

**Ejercicios guía:** 041–050 de cada categoría. Se construye la app mientras se resuelven los ejercicios; el número diez marca una revisión, no el inicio de la implementación.

| Área | App independiente | Entrega mínima verificable |
| --- | --- | --- |
| Staff Software Engineering | [Fulfillment](../02-staff/fulfillment/README.md) | At least 100 events processed with one business effect per event and a documented recovery timeline. |
| Platform Architecture | [Recovery Lab](../01-platform/recovery-lab/README.md) | Verified restore, measured recovery and data-loss windows, and a reviewed incident record. |
| AI Product Engineering | [AI Trust Center](../03-ai-product/ai-trust-center/README.md) | Policy decision, redacted trace, cohort eval and incident timeline support closure. |

## Secuencia sugerida dentro del hito

1. **Fulfillment (staff).** Sigue su [guía de construcción](../02-staff/fulfillment/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.
2. **Recovery Lab (platform).** Sigue su [guía de construcción](../01-platform/recovery-lab/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.
3. **AI Trust Center (ai-product).** Sigue su [guía de construcción](../03-ai-product/ai-trust-center/BUILD.md) hasta el fallo, recuperación y evidencia. Puedes empezar la siguiente app antes de cerrar esta, pero cada una se evalúa por separado.

Las tres apps usan fixtures propios y no se llaman entre sí como requisito. Las conexiones por API o eventos son extensiones posteriores.

## Criterios para cerrar el hito

1. Cada app inicia con sus propios comandos y datos de prueba, sin importar código ni exigir que otra app esté activa.
2. Cada app implementa sus entregables, documenta contratos y responsables, y prueba el fallo y recuperación definidos en su README.
3. Se declaran presupuestos medibles antes de la prueba: corrección y latencia siempre; coste, confiabilidad o calidad de IA según el caso.
4. Los resultados reales, comandos, versiones, ventanas de observación y una decisión técnica quedan en evidence/ de cada app.
5. El [tracker](../TRACKER.csv) conserva cada app como scaffolded o in_progress hasta que su propia evidencia cumpla estos criterios. El hito se cierra cuando las tres filas están done.

[Todos los hitos](README.md) · [Índice de apps](../README.md)
