# 037. Autoscaling y estabilidad

- **Área:** Principal Systems, Cloud Platform, Contenedores & CI/CD
- **Número dentro del área:** 037
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar reglas de escalado con señales, límites y protección frente a oscilación como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que una cola crece mientras una dependencia aguas abajo está saturada; evitar amplificar la saturación y recuperar la cola dentro del objetivo declarado. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
