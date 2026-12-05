# 028. Despliegues blue green

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 028
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar estrategia de dos entornos con conmutación y compatibilidad de estado como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que el entorno nuevo falla después de recibir tráfico y la base ya cambió; revertir el tráfico sin pérdida y demostrar compatibilidad con el esquema anterior. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
