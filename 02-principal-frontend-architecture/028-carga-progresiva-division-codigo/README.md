# 028. Carga progresiva y división de código

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 028
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar estrategia de partición, prioridad y precarga basada en rutas como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un chunk diferido falla después de publicar una nueva versión; recuperar la navegación con fallback y medir solicitudes y latencia. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
