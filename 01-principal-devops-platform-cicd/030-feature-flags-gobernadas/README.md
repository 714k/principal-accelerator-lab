# 030. Feature flags gobernadas

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 030
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar contrato de flags con propietarios, expiración y evaluación segura como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que el servicio de flags falla y una bandera obsoleta altera una ruta crítica; aplicar valores por defecto seguros y detectar la bandera vencida. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
