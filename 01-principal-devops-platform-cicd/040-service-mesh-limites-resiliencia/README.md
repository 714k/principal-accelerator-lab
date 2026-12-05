# 040. Service mesh y límites de resiliencia

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 040
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar políticas de tráfico, identidad y timeouts entre servicios como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que reintentos del mesh y del cliente se multiplican durante una caída; limitar intentos totales y comprobar el impacto sobre latencia y carga. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
