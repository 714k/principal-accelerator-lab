# Orden de construcción de las aplicaciones

## 1. Recorre los hitos en orden

Sigue [01](milestones/01-foundations.md) → [02](milestones/02-contracts-and-control.md) → [03](milestones/03-data-and-delivery.md) → [04](milestones/04-retrieval-and-isolation.md) → [05](milestones/05-recovery-and-governance.md). Cada hito corresponde al siguiente bloque de diez ejercicios de las tres categorías. Dentro de un hito, el orden sugerido es Staff → Platform → AI Product; las apps no se necesitan entre sí para funcionar o aprobarse.

Empieza a construir la app después de leer los primeros ejercicios relacionados. Resuelve los demás mientras agregas sus herramientas al producto. El décimo ejercicio es una revisión del hito, no el momento de comenzar la app.

## 2. Sigue el mismo ciclo dentro de cada app

1. Abre su `README.md` y `BUILD.md`. Ejecuta `npm run check` y `npm start` desde la carpeta de esa app. Confirma que `/health` responde. El servidor inicial es solo un scaffold.
2. Define el contrato y los datos de prueba indicados en `BUILD.md`: entradas, salidas, versiones, responsables y límites de confianza. Declara presupuestos antes de medir.
3. Implementa la primera función útil con datos locales y pruebas de comportamiento. Añade `npm test` y una comprobación de tipos con TypeScript al paquete cuando aparezca código de dominio; el `npm run check` del scaffold inicial solo comprueba sintaxis. Mantén el código, las dependencias y los datos dentro de la carpeta de la app.
4. Aplica las herramientas de los ejercicios enlazados. Cuando hagan falta PostgreSQL, un navegador, Kubernetes o un proveedor, prepara un entorno desechable que la app pueda iniciar o documentar sin exigir otra app de este repositorio.
5. Ejecuta el caso correcto, el fallo indicado y la recuperación con la misma carga. Comprueba que se conserva el estado y que el límite de seguridad o de propiedad no se cruza.
6. Guarda comandos, versiones, entradas, salidas, ventanas de observación, métricas y una decisión técnica en `evidence/`. Actualiza [TRACKER.csv](TRACKER.csv) a `in_progress` al empezar y a `done` únicamente cuando la evidencia cumpla la guía y el hito.

## 3. Mantén la independencia

Cada app tiene su propio `package.json`, puerto y guía. No importes módulos desde otra app ni uses su base de datos como requisito. Si luego quieres conectarlas, hazlo mediante una API o un evento versionado y conserva fixtures locales para ejecutar y probar cada app por separado.

El código de aplicaciones, scripts y evaluaciones se escribe en TypeScript/Node.js. SQL, YAML y HCL se usan solamente como configuración de las herramientas que lo requieren. Los [nueve capstones](../exercises/04-staff-stack-capstones/README.md) vienen después de los cinco hitos y reúnen el trabajo transversal.

[Índice de apps](README.md) · [Hitos](milestones/README.md)
