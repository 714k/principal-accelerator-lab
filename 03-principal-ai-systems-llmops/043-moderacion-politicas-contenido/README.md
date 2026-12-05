# 043. Moderación y políticas de contenido

- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Número dentro del área:** 043
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar capas de clasificación y políticas versionadas para entradas y salidas como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una respuesta parcial en streaming viola una política después de varios fragmentos; interrumpir según política, registrar decisión y evaluar falsos positivos por cohorte. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
