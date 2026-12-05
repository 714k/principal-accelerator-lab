# 036. Arquitectura de tablas a escala

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 036
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar contrato de paginación, ordenación y selección para datos grandes como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que los datos cambian mientras el usuario pagina y selecciona filas; mantener semántica de selección explícita y medir interacción con volumen representativo. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
