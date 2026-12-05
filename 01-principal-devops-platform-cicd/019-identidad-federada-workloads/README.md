# 019. Identidad federada para workloads

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 019
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar contratos de identidad efímera entre servicios y proveedores como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un token expira durante una operación y otro es reutilizado fuera de audiencia; renovar sin interrupción y rechazar tokens con audiencia incorrecta. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
