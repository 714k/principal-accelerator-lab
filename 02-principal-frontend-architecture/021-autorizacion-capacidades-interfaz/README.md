# 021. Autorización y capacidades de interfaz

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 021
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar contrato de capacidades y estados de interfaz coherente con el servidor como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un permiso se revoca mientras una pantalla está abierta; ocultar o deshabilitar la acción y verificar que el servidor rechaza la operación. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
