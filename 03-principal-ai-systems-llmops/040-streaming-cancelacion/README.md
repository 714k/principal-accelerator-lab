# 040. Streaming y cancelación

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 040
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar contrato de eventos parciales, cancelación y estado final en respuestas en streaming como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que la conexión se corta después de emitir texto parcial y antes de completar una herramienta; marcar resultado incompleto, cancelar trabajo seguro y evitar efectos duplicados. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
