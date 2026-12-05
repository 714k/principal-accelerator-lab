# 026. Versionado de embeddings

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 026
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar contrato de dimensión, modelo y migración de índices vectoriales como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que se cambia el modelo de embeddings mientras hay consultas activas; mantener índices compatibles durante la migración y medir calidad y rollback. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
