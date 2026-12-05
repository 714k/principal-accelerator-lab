# 047. Gobierno de cambios de plataforma

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 047
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar proceso de compatibilidad, deprecación y comunicación de cambios como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un equipo crítico no puede migrar antes de retirar una API; aplicar una excepción con fecha y probar coexistencia y retirada progresiva. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
