# 037. Caché semántica segura

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 037
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar claves y límites de similitud, identidad, permisos y frescura para caché como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que consultas parecidas de usuarios con permisos distintos devuelven respuestas diferentes; impedir reutilización entre ámbitos y medir tasa de acierto y errores. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
