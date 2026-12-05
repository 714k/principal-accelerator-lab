# 012. Presupuestos de error operativos

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 012
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar política de liberación vinculada al consumo del presupuesto de error como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un servicio consume el presupuesto antes de una entrega prioritaria; bloquear o autorizar mediante excepción auditada y verificar su caducidad. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
