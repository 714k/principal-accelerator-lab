# Principal Accelerator Lab

150 ejercicios prácticos para desarrollar criterio de **Principal Engineer** en plataformas y sistemas compartidos. Cada área contiene exactamente 50 ejercicios y reinicia su numeración de `001` a `050`; el identificador completo es la combinación de área y número.

## Áreas

1. [Principal Systems, Cloud Platform, Contenedores & CI/CD](01-principal-devops-platform-cicd/) — `001`–`050`.
2. [Principal Frontend Platform, Contratos, Design Systems & Rendimiento](02-principal-frontend-architecture/) — `001`–`050`.
3. [Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística](03-principal-ai-systems-llmops/) — `001`–`050`.

## Enfoque

Cada ejercicio exige diseñar para varios equipos o servicios: contratos y estándares versionados, guardrails, seguridad y gobernanza; SLI/SLO y presupuestos de error, latencia y costo; migraciones sin downtime y contingencia o rollback. Se analizan deriva, fallos en cascada y trade-offs explícitos. El objetivo es producir evidencia reproducible y decisiones fundamentadas, no aplicaciones completas.

## Flujo de trabajo

1. Elegir un área y ejercicio; leer su `README.md` y `SPEC.md`.
2. Definir el alcance, las métricas y los umbrales antes de construir una simulación, prototipo o prueba de contrato proporcional al riesgo.
3. Ejecutar los escenarios normales y de fallo, verificar migración y recuperación y documentar resultados y decisiones en la bitácora ADR del ejercicio.
4. Actualizar la fila correspondiente en [TRACKER.csv](TRACKER.csv): usar `pending`, `in_progress` o `done` en `status` y una ruta o referencia verificable en `evidence`. Marcar `done` solo cuando se cumplan los criterios y exista evidencia.

Las filas se identifican por `area` y `number`; `path` apunta al directorio real del ejercicio. Los campos de evidencia empiezan vacíos.
