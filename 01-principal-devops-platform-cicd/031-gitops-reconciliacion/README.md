# 031. GitOps y reconciliación

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 031
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar flujo declarativo con promoción, reconciliación y control de deriva como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un operador modifica producción fuera del repositorio y el controlador pierde conexión; detectar deriva, preservar evidencia y reconciliar según la política acordada. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
