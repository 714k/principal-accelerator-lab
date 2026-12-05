# 020. Autenticación y sesión frontend

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 020
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar ciclo de vida de sesión, renovación y límites entre aplicaciones como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que el token expira durante navegación simultánea en varias pestañas; renovar de forma coordinada y cerrar acceso al revocar la sesión. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
