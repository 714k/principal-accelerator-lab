# 030. Frescura e invalidación de índices

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 030
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar política de actualización, borrado e invalidación para índices y cachés como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una fuente elimina contenido que permanece en el índice y en caché; dejar de recuperar el contenido y medir el tiempo de propagación. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
