# Aplicaciones TypeScript/Node.js

Quince aplicaciones independientes organizadas en tres áreas y [cinco hitos](milestones/README.md). Cada app tiene su propio package.json, puerto, código y escenarios de prueba. El código de aplicación y sus scripts usan solo TypeScript/Node.js; SQL, YAML o HCL se reservan para configuración de herramientas cuando el hito lo requiera.

Empieza por el [orden de construcción](WORKFLOW.md). Cada app tiene un `BUILD.md` con pasos propios, y cada hito enlaza las tres guías que le corresponden.

| Área | Apps | Índice |
| --- | --- | --- |
| Staff Software Engineering | 5 | [Ver apps](02-staff/README.md) |
| Platform Architecture | 5 | [Ver apps](01-platform/README.md) |
| AI Product Engineering | 5 | [Ver apps](03-ai-product/README.md) |

## Estado y ejecución

Las 15 apps están en estado scaffolded: arrancan y exponen /health, pero las funciones de producto y las integraciones externas son entregables pendientes. Usa el [tracker](TRACKER.csv) y los criterios de cada hito para registrar el avance. Cada app puede iniciarse desde su carpeta con npm start; ninguna depende de otra app en tiempo de ejecución.

Las conexiones entre apps serán opcionales y pasarán por contratos HTTP versionados. Los nueve [capstones](../exercises/04-staff-stack-capstones/README.md) quedan como evaluación transversal después de estos hitos.

[Índice de ejercicios](../exercises/README.md)
