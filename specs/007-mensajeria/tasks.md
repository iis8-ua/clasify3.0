# Tasks: Mensajería

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/007-mensajeria/`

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

- [x] T001 Crear `frontend-ionic/src/pages/MensajesPage.vue`, `ConversacionPage.vue` y `src/components/mensajeria/`.
- [x] T002 Crear `frontend-ionic/src/services/mensajesService.js` y `src/stores/mensajes.js`.
- [x] T003 Añadir la tab Mensajes en `frontend-ionic/src/components/layout/AppTabs.vue` y el router.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T004 Implementar `mensajesService` con bandeja, hilo, envío y contacto en `frontend-ionic/src/services/mensajesService.js`.
- [x] T005 Implementar `stores/mensajes.js` con conversaciones, hilo y no leídos en `frontend-ionic/src/stores/mensajes.js`.
- [x] T006 Crear `frontend-ionic/src/components/mensajeria/TarjetaConversacion.vue`, `frontend-ionic/src/components/mensajeria/HiloMensajes.vue` y `frontend-ionic/src/components/mensajeria/FormularioMensaje.vue`.
- [x] T007 Crear `frontend-ionic/src/components/mensajeria/UltimosMensajes.vue` y conectarlo al detalle.

## Phase 3: User Story 1 - Contactar con un vendedor (Priority: P1)

**Goal**: Iniciar o recuperar una conversación desde el detalle.

**Independent Test**: Pulsar contactar en un anuncio ajeno y enviar un mensaje.

### Tests for User Story 1

- [x] T008 [P] [US1] Crear `frontend-ionic/tests/mensajeria/contactar.spec.js`.

### Implementation for User Story 1

- [x] T009 [US1] Añadir la acción Contactar en `AnuncioDetallePage.vue` en `frontend-ionic/src/pages/AnuncioDetallePage.vue`.
- [x] T010 [US1] Conectar `POST /anuncios/:id/mensajes` y abrir la conversación en `frontend-ionic/src/pages/MensajesPage.vue`.
- [x] T011 [US1] Ocultar la acción al autor y manejar errores en `frontend-ionic/src/pages/AnuncioDetallePage.vue`.


## Phase 4: User Story 2 - Consultar la bandeja (Priority: P1)

**Goal**: Ver conversaciones con anuncio, contraparte, último mensaje y no leídos.

**Independent Test**: Abrir Mensajes y comprobar la bandeja.

### Tests for User Story 2

- [x] T012 [P] [US2] Crear `frontend-ionic/tests/mensajeria/bandeja.spec.js`.
- [x] T013 [P] [US2] Crear `frontend-ionic/tests/mensajeria/mensajesService.spec.js`.

### Implementation for User Story 2

- [x] T014 [US2] Implementar `MensajesPage.vue` con lista y estados en `frontend-ionic/src/pages/MensajesPage.vue`.
- [x] T015 [US2] Implementar `TarjetaConversacion.vue` en `frontend-ionic/src/components/mensajeria/TarjetaConversacion.vue`.
- [x] T016 [US2] Cargar más conversaciones y actualizar no leídos en `frontend-ionic/src/pages/ConversacionPage.vue`.


## Phase 5: User Story 3 - Leer y responder un hilo (Priority: P1)

**Goal**: Leer mensajes, cargar anteriores y enviar respuestas.

**Independent Test**: Abrir un hilo, enviar un mensaje y comprobar la actualización.

### Tests for User Story 3

- [x] T017 [P] [US3] Crear `frontend-ionic/tests/mensajeria/conversacion.spec.js`.

### Implementation for User Story 3

- [x] T018 [US3] Implementar `ConversacionPage.vue` y `HiloMensajes.vue` en `frontend-ionic/src/components/mensajeria/HiloMensajes.vue`.
- [x] T019 [US3] Implementar `FormularioMensaje.vue` con límite de 1000 caracteres en `frontend-ionic/src/components/mensajeria/FormularioMensaje.vue`.
- [x] T020 [US3] Actualizar hilo y bandeja tras enviar en `frontend-ionic/src/pages/ConversacionPage.vue`.


## Phase 6: User Story 4 - Ver últimos mensajes en el detalle (Priority: P2)

**Goal**: Mostrar los últimos mensajes solo a participantes.

**Independent Test**: Abrir un detalle con conversación activa y comprobar los mensajes.

### Tests for User Story 4

- [x] T021 [P] [US4] Crear `frontend-ionic/tests/mensajeria/ultimosMensajes.spec.js`.

### Implementation for User Story 4

- [x] T022 [US4] Implementar `UltimosMensajes.vue` en `frontend-ionic/src/components/mensajeria/UltimosMensajes.vue`.
- [x] T023 [US4] Conectarlo al detalle solo para participantes en `frontend-ionic/src/pages/AnuncioDetallePage.vue`.
- [x] T024 [US4] Manejar ausencia de mensajes y errores en `frontend-ionic/src/pages/MensajesPage.vue`.


## Phase 7: Polish & Cross-Cutting Concerns

- [x] T025 Revisar accesibilidad de bandeja, hilo y formulario en `frontend-ionic/src/pages/ConversacionPage.vue`.
- [x] T026 Ejecutar `cd frontend-ionic && npm run test:unit` y `npm run build` en `frontend-ionic/package.json`.
- [x] T027 Actualizar `README.md` y `docs/validacion.md` con las comprobaciones de mensajería.

## Dependencies & Execution Order

- **US1** depende del detalle y del servicio de contacto.
- **US2** depende del servicio de bandeja.
- **US3** depende de US2 para abrir el hilo.
- **US4** depende del detalle y de los participantes.

## Parallel Example

- Las pruebas de contacto, bandeja, hilo y últimos mensajes pueden escribirse en paralelo.
- `TarjetaConversacion.vue`, `HiloMensajes.vue` y `FormularioMensaje.vue` pueden implementarse en paralelo.
- La bandeja y el hilo comparten el store.

## Implementation Strategy

1. Implementar servicio, store y tab.
2. Completar contacto y bandeja.
3. Añadir hilo y envío.
4. Validar últimos mensajes, accesibilidad y build.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
