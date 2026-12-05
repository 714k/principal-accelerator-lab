# 015. Ejecución de herramientas con idempotencia

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 015
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar protocolo de llamadas con claves de idempotencia y resultados estructurados como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una respuesta se pierde después de que una herramienta modifica un recurso; reintentar sin duplicar el efecto y recuperar el resultado original. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
