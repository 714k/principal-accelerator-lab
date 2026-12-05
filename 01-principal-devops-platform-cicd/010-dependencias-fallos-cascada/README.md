# 010. Dependencias y fallos en cascada

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 010
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar mapa de dependencias y políticas de aislamiento, timeout y reintento como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una base de datos lenta provoca una tormenta de reintentos; limitar concurrencia y reintentos y mantener el servicio crítico dentro de su presupuesto. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
