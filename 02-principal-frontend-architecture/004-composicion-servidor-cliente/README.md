# 004. Composición en servidor y cliente

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 004
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar criterios de composición según latencia, caché y aislamiento como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un fragmento del servidor agota su tiempo de respuesta; renderizar el resto de la página con fallback y medir el impacto en experiencia. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
