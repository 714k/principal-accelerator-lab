# 023. Estrategia de runners compartidos

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 023
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar aislamiento, cuotas y limpieza de runners para múltiples equipos como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un job no confiable intenta leer datos de otro y monopoliza capacidad; impedir acceso cruzado y demostrar reparto justo y limpieza entre jobs. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
