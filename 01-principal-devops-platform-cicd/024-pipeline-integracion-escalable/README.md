# 024. Pipeline de integración escalable

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 024
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar pipeline parametrizado con caché, paralelismo y controles obligatorios como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un cambio en librería compartida afecta servicios no modificados; seleccionar pruebas dependientes y rechazar promoción ante incompatibilidad. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
