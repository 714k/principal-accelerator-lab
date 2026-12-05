# 033. Diseño offline y sincronización

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 033
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar modelo de datos locales, caducidad y resolución de conflictos como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que dos dispositivos editan un recurso sin conexión y se reconectan en distinto orden; resolver o exponer el conflicto sin pérdida silenciosa de datos. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
