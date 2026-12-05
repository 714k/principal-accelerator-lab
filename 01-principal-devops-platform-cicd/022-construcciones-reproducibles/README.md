# 022. Construcciones reproducibles

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 022
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar proceso de build hermético y registro de dependencias y herramientas como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una dependencia mutable cambia entre dos ejecuciones; detectar la divergencia y reproducir el artefacto a partir de entradas fijadas. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
