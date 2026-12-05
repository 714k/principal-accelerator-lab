# 006. Recuperación ante desastre

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 006
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar plan de recuperación con dependencias, restauración y orden de arranque como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que el plano de control principal y sus credenciales dejan de estar disponibles; restaurar en entorno aislado y medir RTO, RPO e integridad de datos. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
