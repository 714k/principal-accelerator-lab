# 029. Migraciones de datos expand contract

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 029
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar protocolo de migración de esquema con versiones coexistentes como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que conviven instancias antiguas y nuevas durante una migración interrumpida; reanudar o revertir sin downtime y verificar integridad antes de retirar el esquema antiguo. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
