# 010. Orquestación de flujos LLM

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 010
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar máquina de estados con pasos, límites y contratos de entrada y salida como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un paso devuelve salida inválida después de una llamada costosa; validar el estado, limitar reintentos y reanudar o terminar con evidencia. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
