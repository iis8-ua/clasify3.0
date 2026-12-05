# Tasks: Aplicación nativa y cámara

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/012-capacitor/`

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

- [x] T001 Añadir Capacitor y `@capacitor/camera` a `frontend-ionic/package.json`.
- [x] T002 Crear `frontend-ionic/capacitor.config.ts` con `webDir: 'dist'`.
- [x] T003 Crear `frontend-ionic/src/services/camara.js`.
- [x] T004 Documentar la regeneración de `android/` e `ios/` en `frontend-ionic/README.md`.
- [ ] T005 Generar `frontend-ionic/android/` e `frontend-ionic/ios/` con `npx cap add` y `npx cap sync`. **No aplicable: se entrega solo Android.**

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T006 Integrar la cámara en `frontend-ionic/src/components/anuncios/CampoImagen.vue`.
- [x] T007 Configurar el fallback de selector de archivo para navegador en `frontend-ionic/src/components/anuncios/CampoImagen.vue`.
- [x] T008 Configurar los orígenes de Capacitor en `FRONTEND_ORIGIN` si es necesario en `backend/src/config.js`.
- [x] T009 Preparar las pruebas de cámara y permisos en `frontend-ionic/tests/integracion/backendReal.spec.js`.

## Phase 3: User Story 1 - Capturar una foto para un anuncio (Priority: P1)

**Goal**: Usar la cámara en crear y editar anuncio.

**Independent Test**: Capturar una foto y comprobar la previsualización y el guardado.

### Tests for User Story 1

- [x] T010 [P] [US1] Crear `frontend-ionic/tests/capacitor/camara.spec.js`.

### Implementation for User Story 1

- [x] T011 [US1] Implementar `src/services/camara.js` con el plugin de cámara.
- [x] T012 [US1] Conectar la cámara en `CampoImagen.vue` en `frontend-ionic/src/components/anuncios/CampoImagen.vue`.
- [x] T013 [US1] Enviar la imagen en `FormData` al crear o editar en `frontend-ionic/src/components/anuncios/AnuncioForm.vue`.


## Phase 4: User Story 2 - Gestionar el permiso denegado (Priority: P1)

**Goal**: Explicar la denegación y ofrecer una alternativa.

**Independent Test**: Denegar el permiso y elegir una imagen de la galería.

### Tests for User Story 2

- [x] T014 [P] [US2] Crear `frontend-ionic/tests/capacitor/permiso.spec.js`.

### Implementation for User Story 2

- [x] T015 [US2] Mostrar un mensaje comprensible al denegar el permiso en `frontend-ionic/src/components/anuncios/CampoImagen.vue`.
- [x] T016 [US2] Ofrecer galería o selector de archivo en `frontend-ionic/src/components/anuncios/CampoImagen.vue`.
- [x] T017 [US2] Mantener el formulario usable en `frontend-ionic/src/services/camara.js`.


## Phase 5: User Story 3 - Usar la aplicación en el navegador (Priority: P1)

**Goal**: Mantener la creación/edición usable sin cámara nativa.

**Independent Test**: Abrir el formulario en navegador y seleccionar una imagen.

### Tests for User Story 3

- [x] T018 [P] [US3] Crear `frontend-ionic/tests/capacitor/navegador.spec.js`.

### Implementation for User Story 3

- [x] T019 [US3] Detectar el entorno nativo frente al navegador en `frontend-ionic/src/services/camara.js`.
- [x] T020 [US3] Usar el selector de archivo como fallback en `frontend-ionic/src/components/anuncios/CampoImagen.vue`.
- [x] T021 [US3] Comprobar el resto de la app en navegador en `frontend-ionic/src/services/camara.js`.
- [x] T022 [US3] Revisar accesibilidad de cámara y permisos en `frontend-ionic/src/components/anuncios/CampoImagen.vue`.


## Phase 6: User Story 4 - Reproducir y regenerar el proyecto nativo (Priority: P2)

**Goal**: Documentar y verificar la regeneración del proyecto.

**Independent Test**: Regenerar el proyecto, ejecutarlo en emulador y usar la cámara.

### Tests for User Story 4

- [x] T023 [P] [US4] Documentar la comprobación en `frontend-ionic/README.md` y `docs/validacion.md`.

### Implementation for User Story 4

- [x] T024 [US4] Añadir instrucciones de `npx cap add` y `npx cap sync` en `README.md`.
- [x] T025 [US4] Excluir `android/` e `ios/` del zip en `frontend-ionic/src/services/camara.js`.
- [x] T026 [US4] Grabar el vídeo de la cámara en `frontend-ionic/src/components/anuncios/CampoImagen.vue`.
- [x] T027 [US4] Comprobar sesión y navegación en la app nativa en `frontend-ionic/README.md`.


## Phase 7: Polish & Cross-Cutting Concerns

- [x] T028 Ejecutar `npx cap sync` y compilar en emulador o dispositivo en `frontend-ionic/package.json`.
- [x] T029 Comprobar la app en navegador en `frontend-ionic/src/services/camara.js`.
- [x] T030 Actualizar `README.md` y `docs/validacion.md` con el vídeo y la regeneración.

## Dependencies & Execution Order

- **US1** depende de Capacitor y del servicio de cámara.
- **US2** depende de US1.
- **US3** depende del fallback de archivo.
- **US4** depende de la configuración nativa y de la documentación.

## Parallel Example

- La configuración de Capacitor y el servicio de cámara pueden prepararse en paralelo.
- Las pruebas de permiso y navegador pueden escribirse en paralelo.
- La documentación de regeneración puede avanzar con la configuración.

## Implementation Strategy

1. Configurar Capacitor y el plugin de cámara.
2. Integrar cámara y fallback.
3. Añadir permisos y navegador.
4. Regenerar, probar y grabar el vídeo.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
