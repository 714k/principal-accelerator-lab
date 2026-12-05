# 022. Observabilidad de herramientas MCP

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 022
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar trazabilidad de llamadas MCP con latencia, errores y redacción de datos sensibles como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una herramienta falla intermitentemente y devuelve información privada en el error; correlacionar el fallo y comprobar que los registros no incluyen el dato privado. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
