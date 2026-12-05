# 014. Estado y recuperación de flujos

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 014
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar persistencia de checkpoints y semántica de reanudación de tareas como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un proceso cae después de ejecutar una herramienta pero antes de registrar el resultado; reanudar sin repetir efectos y conservar la cronología verificable. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
