# 005. Arquitectura multi-región

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 005
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar topología activa y estrategia de conmutación con consistencia explícita como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una región queda aislada con escrituras en tránsito; conmutar, medir RTO y RPO y reconciliar sin pérdida fuera del presupuesto acordado. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
