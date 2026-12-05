# 039. Presupuestos de latencia LLM

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 039
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar descomposición de latencia de recuperación, modelo y herramientas con objetivos por ruta como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un proveedor incrementa su tiempo al primer token en una región; detectar la regresión regional y aplicar fallback dentro del presupuesto acordado. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
