# 028. Reranking y presupuesto de latencia

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 028
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar etapa de reranking con límites de candidatos, latencia y costo como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que el reranker supera su timeout durante un pico de tráfico; usar un fallback documentado y medir calidad, latencia y costo comparados. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
