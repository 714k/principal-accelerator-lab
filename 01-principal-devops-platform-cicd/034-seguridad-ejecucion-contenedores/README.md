# 034. Seguridad de ejecución en contenedores

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 034
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar perfiles de permisos, sistema de archivos y aislamiento en runtime como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un contenedor intenta escalar privilegios o escribir en una ruta protegida; bloquear ambas acciones y registrar evidencia sin afectar workloads autorizados. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
