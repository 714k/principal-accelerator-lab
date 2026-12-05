# 025. Telemetría de experiencia de usuario

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 025
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar esquema de eventos con privacidad, correlación y propiedad como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que dos equipos publican eventos con significado incompatible; rechazar el esquema incompatible y reconstruir un flujo sin datos sensibles. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
