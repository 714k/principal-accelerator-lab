# 027. Despliegues canary por SLO

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 027
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar controlador de liberación gradual con análisis de métricas y abortos como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que la versión nueva degrada solamente una ruta de bajo volumen; detectar degradación por ruta, detener el avance y revertir automáticamente. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
