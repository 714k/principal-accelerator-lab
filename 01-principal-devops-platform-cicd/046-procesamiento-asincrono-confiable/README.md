# 046. Procesamiento asíncrono confiable

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 046
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar contratos de eventos, idempotencia y manejo de mensajes fallidos como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un mensaje duplicado llega fuera de orden y otro no puede procesarse; evitar efectos duplicados y recuperar el mensaje fallido con trazabilidad. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
