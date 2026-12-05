# 029. Permisos en recuperación RAG

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 029
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar filtrado de documentos por identidad y autorización antes de generar contexto como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un documento indexado cambia de permisos mientras una consulta está en curso; impedir su exposición y verificar propagación de revocación dentro del objetivo. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
