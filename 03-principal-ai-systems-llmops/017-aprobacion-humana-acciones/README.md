# 017. Aprobación humana de acciones

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 017
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar flujo de revisión con alcance, caducidad y vinculación al estado aprobado como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que los argumentos de una acción cambian después de su aprobación; invalidar la aprobación y requerir una nueva antes de ejecutar. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
