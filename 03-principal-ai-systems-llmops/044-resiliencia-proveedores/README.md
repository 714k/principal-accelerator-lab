# 044. Resiliencia ante proveedores

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 044
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar enrutamiento y degradación entre proveedores con compatibilidad y privacidad como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que el proveedor principal agota cuota y el alternativo carece de una capacidad; aplicar fallback permitido o degradar explícitamente y medir impacto en calidad. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
