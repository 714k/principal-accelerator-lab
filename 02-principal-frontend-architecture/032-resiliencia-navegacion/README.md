# 032. Resiliencia de navegación

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 032
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar límites de error, estados parciales y recuperación por ruta como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una vista falla tras una navegación y el usuario tiene cambios sin guardar; aislar el fallo y recuperar navegación y cambios según el contrato. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
