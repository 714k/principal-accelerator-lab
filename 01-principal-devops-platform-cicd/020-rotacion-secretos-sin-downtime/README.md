# 020. Rotación de secretos sin downtime

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 020
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar protocolo de rotación con coexistencia y revocación progresiva como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un consumidor permanece con credenciales anteriores durante la rotación; mantener servicio durante la ventana y detectar y revocar el consumidor rezagado. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
