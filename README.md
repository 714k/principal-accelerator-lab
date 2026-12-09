# Principal Accelerator Lab

Ejercicios prácticos de TypeScript/Node.js para desarrollar criterio de Principal Engineer, junto con aplicaciones independientes para aplicar lo aprendido.

## Estructura

- [Ejercicios](exercises/README.md): 150 laboratorios en tres categorías y nueve capstones de integración.
- [Apps](apps/README.md): 15 aplicaciones independientes organizadas en cinco hitos.

Los ejercicios se distribuyen entre [DevOps y Platform](exercises/01-principal-devops-platform-cicd/README.md), [Frontend Architecture](exercises/02-principal-frontend-architecture/README.md) y [AI Systems y LLMOps](exercises/03-principal-ai-systems-llmops/README.md). Cada categoría tiene su propio tracker, pruebas y comandos de ejecución.

## Comenzar

Con Node.js 22.18+ y npm, desde la raíz del repositorio:

```bash
npm ci
npm run validate
npm run check
npm test
npm run test:devops -- 001
npm run lab:devops -- 001
npm run benchmark:001
```

Lee el `README.md` y el `SPEC.md` de cada ejercicio antes de comenzar. Registra los resultados y la evidencia en el tracker correspondiente. Las apps tienen sus propias guías `BUILD.md` y pueden iniciarse desde sus carpetas con `npm start`.
