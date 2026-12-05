# 045. Backups y restauración verificable

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 045
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar política de copias inmutables y restauraciones periódicas como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una copia reciente está corrupta y las credenciales principales están comprometidas; restaurar desde una copia anterior aislada y verificar integridad y RPO. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
