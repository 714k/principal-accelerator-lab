# 017. Gestión de estado de infraestructura

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 017
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar estrategia de almacenamiento, bloqueo y recuperación del estado compartido como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que dos automatizaciones intentan modificar el mismo recurso y una falla a mitad; impedir escritura concurrente y recuperar el estado sin destruir recursos existentes. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
