# 016. Autorización de herramientas

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 016
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar modelo de permisos por usuario, herramienta y operación con mínimo privilegio como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un prompt solicita usar una herramienta fuera de las capacidades del usuario; rechazar la operación y conservar un registro sin exponer secretos. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
