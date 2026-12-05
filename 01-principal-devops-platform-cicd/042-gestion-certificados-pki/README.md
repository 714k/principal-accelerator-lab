# 042. Gestión de certificados y PKI

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 042
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar emisión, renovación y revocación automatizadas de certificados como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una autoridad intermedia rota y un consumidor no actualiza su confianza; mantener la ventana de coexistencia y detectar al consumidor rezagado. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
