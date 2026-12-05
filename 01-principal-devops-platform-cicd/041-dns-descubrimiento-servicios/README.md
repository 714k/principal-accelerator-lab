# 041. DNS y descubrimiento de servicios

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 041
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar diseño de descubrimiento, TTL y comportamiento ante registros obsoletos como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una instancia retirada permanece en cachés de clientes; detectar el registro obsoleto y recuperar tráfico dentro del objetivo declarado. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
