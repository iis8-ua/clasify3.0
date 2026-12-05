# Tasks: Validación móvil y evidencias

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/013-validacion-movil/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/contracts.md

**Tests**: Se incluyen tareas de prueba porque el plan y la spec exigen verificación. Las pruebas unitarias y de componentes usan Vitest; la validación en dispositivo o emulador se realiza en la fase final y en `013-validacion-movil`.

**Organization**: Tareas agrupadas por historia de usuario para que cada una sea implementable y verificable de forma independiente.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: puede ejecutarse en paralelo (archivos distintos, sin dependencias pendientes)
- **[Story]**: historia de usuario a la que pertenece la tarea
- Todas las tareas incluyen la ruta de archivo concreta

## Path Conventions

- Frontend: `frontend-ionic/src/` y `frontend-ionic/tests/`
- Backend (solo 011 y CORS de 012): `backend/src/` y `backend/tests/`
- Documentación de validación: `docs/validacion.md`


## Phase 1: Setup (Shared Infrastructure)

- [x] T001 Crear `docs/validacion.md` con el formato de evidencias.
- [x] T002 Configurar Vitest y, si se decide, Playwright en `frontend-ionic/`.
- [x] T003 Preparar el entorno de backend y seed para las pruebas en `docs/validacion.md`.
- [x] T004 Configurar `frontend-ionic/playwright.config.js` y `frontend-ionic/tests/e2e/recorrido.spec.js` si se usa Playwright.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T005 Definir la tabla de casos mínimos y el recorrido completo en `docs/validacion.md`.
- [x] T006 Preparar el guion del vídeo y las capturas en `docs/validacion.md`.
- [x] T007 Preparar el dispositivo o emulador y la conexión al backend real en `docs/validacion.md`.

## Phase 3: User Story 1 - Repetir las comprobaciones (Priority: P1)

**Goal**: Documentar pasos, datos, resultados esperados y obtenidos.

**Independent Test**: Seguir la documentación desde un entorno limpio.

### Tests for User Story 1

- [x] T008 [P] [US1] Revisar que cada comprobación se puede repetir siguiendo `docs/validacion.md`.

### Implementation for User Story 1

- [x] T009 [US1] Completar `docs/validacion.md` con comandos y resultados.
- [x] T010 [US1] Registrar el entorno y los usuarios de prueba en `docs/validacion.md`.
- [x] T011 [US1] Documentar las limitaciones conocidas en el README en `README.md`.


## Phase 4: User Story 2 - Ejecutar el recorrido completo (Priority: P1)

**Goal**: Validar login, crear, localizar, detalle, editar, eliminar y logout en móvil.

**Independent Test**: Ejecutar el recorrido en dispositivo o emulador y grabar el vídeo.

### Tests for User Story 2

- [x] T012 [P] [US2] Crear `frontend-ionic/tests/integracion/backendReal.spec.js` si se automatiza parte del recorrido.

### Implementation for User Story 2

- [x] T013 [US2] Ejecutar el recorrido contra el backend real en `docs/validacion.md`.
- [x] T014 [US2] Grabar el vídeo completo en `docs/validacion.md`.
- [x] T015 [US2] Registrar dispositivo, acceso, datos y resultados en `docs/validacion.md`.


## Phase 5: User Story 3 - Validar las ampliaciones (Priority: P2)

**Goal**: Comprobar PWA, push y Capacitor en móvil o emulador.

**Independent Test**: Instalar la PWA, recibir push y usar la cámara.

### Tests for User Story 3

- [x] T016 [P] [US3] Documentar las comprobaciones de PWA, push y Capacitor en `docs/validacion.md`.

### Implementation for User Story 3

- [x] T017 [US3] Validar PWA y offline en `docs/validacion.md`.
- [x] T018 [US3] Validar los tres eventos push y el logout en `docs/validacion.md`.
- [x] T019 [US3] Validar la cámara y el permiso denegado en `docs/validacion.md`.
- [x] T020 [US3] Validar accesibilidad básica de la app en `docs/validacion.md`.


## Phase 6: User Story 4 - Registrar resultados y limitaciones (Priority: P1)

**Goal**: Dejar evidencia real y transparente.

**Independent Test**: Revisar que no hay resultados hipotéticos.

### Tests for User Story 4

- [x] T021 [P] [US4] Comprobar que `docs/validacion.md` y el README coinciden con lo observado.

### Implementation for User Story 4

- [x] T022 [US4] Completar las tablas de resultados en `docs/validacion.md`.
- [x] T023 [US4] Añadir los vídeos y capturas en `docs/validacion.md`.
- [x] T024 [US4] Documentar errores conocidos en `docs/validacion.md`.
- [x] T025 [US4] Documentar ampliaciones no implementadas como no aplicables en `docs/validacion.md`.


## Phase 7: Polish & Cross-Cutting Concerns

- [x] T026 Ejecutar `cd backend && npm test` si se modificó el backend en `backend/package.json`.
- [x] T027 Ejecutar `cd frontend-ionic && npm run test:unit` y `npm run build` en `frontend-ionic/package.json`.
- [x] T028 Revisar que la entrega incluye `.git`, docs, README y los vídeos en `README.md`.

## Dependencies & Execution Order

- **US1** depende del entorno y de la documentación.
- **US2** depende de las specs 001–009 y del backend real.
- **US3** depende de 010, 011 y 012.
- **US4** depende de todas las comprobaciones.

## Parallel Example

- La preparación de PWA, push y Capacitor puede hacerse en paralelo.
- Las pruebas automatizadas y la documentación manual pueden avanzar en paralelo.
- La grabación de vídeos puede coordinarse con las pruebas.

## Implementation Strategy

1. Preparar entorno y documentación.
2. Ejecutar el recorrido completo.
3. Validar ampliaciones.
4. Completar evidencias, vídeos y limitaciones.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
