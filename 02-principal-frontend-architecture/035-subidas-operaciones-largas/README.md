# 035. Subidas y operaciones largas

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 035
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar protocolo de progreso, reintento y cancelación de operaciones extensas como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que la red se interrumpe durante una subida y el usuario repite la acción; reanudar o informar el fallo sin duplicar la operación y mostrar progreso coherente. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
