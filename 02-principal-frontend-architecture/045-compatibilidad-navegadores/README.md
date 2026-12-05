# 045. Compatibilidad de navegadores

- **Área:** Principal Frontend Platform, Contratos, Design Systems & Rendimiento
- **Número dentro del área:** 045
- **Nivel:** Principal Engineer

## Qué hacer

Diseñar matriz de soporte, capacidades y política de retirada como capacidad reutilizable entre al menos dos equipos o servicios. Definir responsables, contratos, guardrails y estrategia de adopción y migración sin downtime.

## Verificación

En un entorno reproducible, simular que un navegador soportado carece de una API usada en una ruta crítica; aplicar fallback medido y detectar una retirada incompatible antes de publicar. Comparar los resultados con los SLI/SLO y presupuestos de latencia, error y costo acordados, y demostrar la contingencia o rollback.

Consultar [SPEC.md](SPEC.md) para alcance, criterios y bitácora.
