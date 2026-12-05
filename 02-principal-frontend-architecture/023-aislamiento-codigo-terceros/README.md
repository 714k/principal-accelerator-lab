# 023. Aislamiento de código de terceros

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 023
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar modelo de sandbox, permisos y presupuesto para integraciones externas como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un script externo deja de responder o intenta acceder a datos sensibles; limitar su acceso y demostrar que el flujo principal sigue funcionando. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
