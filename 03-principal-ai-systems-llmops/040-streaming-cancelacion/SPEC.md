# Streaming y cancelación

## Metadata

- **ID de Área:** 040
- **Área:** Principal AI Systems, MCP, Orquestación, RAG & UX Probabilística
- **Nivel:** Principal Engineer
- **Estado inicial:** pending

## 1. Contexto, Problema Sistémico y Objetivo

Al menos dos equipos o servicios dependen de una capacidad compartida. La falta de un contrato común puede propagar fallos, producir deriva y dificultar su evolución. Diseñar contrato de eventos parciales, cancelación y estado final en respuestas en streaming para que ambos consumidores puedan adoptarlo y evolucionar de manera independiente.

Delimitar dependencias, responsables, límites de confianza y efectos en cadena. Definir objetivos medibles de disponibilidad o calidad, latencia y costo, con sus SLI/SLO y presupuestos de error pertinentes; justificar las métricas que no apliquen.

## 2. Diseño y Pasos Sugeridos

1. Mapear consumidores, flujos y dependencias de **streaming y cancelación**; establecer línea base, SLI/SLO, presupuestos, propietarios y límites de seguridad y gobernanza.
2. Diseñar y versionar contratos, políticas reutilizables y guardrails automatizados para contrato de eventos parciales, cancelación y estado final en respuestas en streaming. Definir compatibilidad, excepciones con vencimiento y detección de deriva.
3. Preparar un prototipo o simulación mínima para dos consumidores, con telemetría y controles verificables. Planificar coexistencia, migración sin downtime, contingencia y rollback con condiciones explícitas de activación.
4. Inyectar el escenario en que la conexión se corta después de emitir texto parcial y antes de completar una herramienta; observar propagación, ejecutar la contingencia y comparar calidad, latencia, errores y costos frente a la línea base.

## 3. Casos Borde, Modos de Fallo y Trade-offs

- **Escenario principal:** la conexión se corta después de emitir texto parcial y antes de completar una herramienta. Identificar causa, radio de impacto, señales tempranas y mecanismo de aislamiento.
- Evaluar consumidores con versiones distintas, indisponibilidad de una dependencia, políticas o configuración obsoletas y una excepción de seguridad vencida. Explicar cómo detectar y contener cada caso.
- Comparar al menos dos alternativas pertinentes para este diseño. Registrar compromisos entre aislamiento y reutilización, disponibilidad y consistencia o calidad, y costo y latencia; justificar la decisión con datos o supuestos explícitos.

## 4. Criterios de Verificación y Aceptación

- Se entrega un diagrama o descripción de arquitectura, responsables, contratos versionados y políticas aplicables a dos consumidores; una prueba demuestra aceptación de una versión compatible y rechazo de una incompatible.
- Se especifican SLI/SLO, ventanas de medición y presupuestos de error, latencia y costo con valores y fuentes de medición. Se compara una línea base con resultados bajo carga y fallo; se explican umbrales incumplidos.
- Se reproduce el escenario principal: marcar resultado incompleto, cancelar trabajo seguro y evitar efectos duplicados. Adjuntar entradas, pasos, resultados observados y evidencia de que el fallo no se propaga fuera del límite definido.
- Se ejercitan detección de deriva, guardrails y al menos una excepción auditada con caducidad. Se demuestran migración con coexistencia sin downtime y contingencia o rollback, verificando integridad y recuperación frente a los objetivos definidos.
- Se documentan decisiones, riesgos residuales y acciones con responsable. No se requiere una aplicación completa: se aceptan prototipos, pruebas de contrato o simulaciones reproducibles.

## 5. Bitácora de Ejecución y Decisión (ADR)

- **Entorno y versiones:** pendiente.
- **Fecha y participantes:** pendiente.
- **Comandos y datos de prueba:** pendiente.
- **Resultados y enlaces a evidencia:** pendiente.
- **Fallos observados y resueltos:** pendiente.
- **ADR — contexto y alternativas:** pendiente.
- **ADR — decisión y trade-off principal:** pendiente.
- **ADR — consecuencias, riesgos y seguimiento:** pendiente.
