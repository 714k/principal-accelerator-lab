# 003. Contratos entre shell y módulos

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 003
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar APIs versionadas de navegación, identidad y eventos entre shell y módulos como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un módulo antiguo recibe un evento con un campo nuevo; validar compatibilidad y rechazar cambios incompatibles antes del despliegue. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
