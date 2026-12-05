# 004. Modelo de tenencia y aislamiento

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 004
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar límites de identidad, red, cómputo y costos por tenant como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un tenant agota su cuota y produce tráfico hacia otro; demostrar aislamiento, límites efectivos y recuperación del tenant afectado. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
