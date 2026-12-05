# 044. Gestión de errores de cliente

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 044
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar taxonomía de errores, correlación y límites de información sensible como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una excepción repetida inunda la telemetría y contiene datos personales; agrupar y limitar eventos, eliminar datos sensibles y conservar diagnóstico útil. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
