# 026. Promoción inmutable de artefactos

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 026
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar flujo de promoción del mismo artefacto entre entornos con evidencia como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un entorno intenta reconstruir el artefacto o alterar su configuración; verificar digest y procedencia e impedir la promoción inconsistente. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
