# Tasks: Notificaciones push

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/011-notificaciones-push/`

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

- [x] T001 Añadir `web-push` a `backend/package.json` y las variables VAPID a `backend/.env.example`.
- [x] T002 Crear la tabla `suscripciones_push` en `backend/src/db/schema.sql`.
- [x] T003 Crear `backend/src/services/pushService.js` y `backend/tests/push.test.js`.
- [x] T004 Crear `frontend-ionic/src/services/notificacionesService.js`, `frontend-ionic/src/stores/notificaciones.js` y `frontend-ionic/src/pages/PerfilNotificacionesPage.vue`.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T005 Implementar el alta y baja de suscripciones en `backend/src/routes/usuarios.js`.
- [x] T006 Implementar el envío de notificaciones en `backend/src/services/pushService.js`.
- [x] T007 Conectar el envío en `favoritoService`, `mensajeService` y `valoracionService` en `backend/src/services/pushService.js`.
- [x] T008 Extender `frontend-ionic/src/sw.js` con `push` y `notificationclick`.
- [x] T009 Implementar la configuración de permiso y suscripción en el frontend en `frontend-ionic/src/pages/PerfilNotificacionesPage.vue`.

## Phase 3: User Story 1 - Activar las notificaciones (Priority: P1)

**Goal**: Explicar y solicitar permiso desde Perfil → Notificaciones.

**Independent Test**: Conceder, denegar y comprobar los estados.

### Tests for User Story 1

- [x] T010 [P] [US1] Crear `frontend-ionic/tests/notificaciones/permiso.spec.js`.
- [x] T011 [P] [US1] Crear `frontend-ionic/tests/notificaciones/notificacionesService.spec.js`.

### Implementation for User Story 1

- [x] T012 [US1] Implementar `PerfilNotificacionesPage.vue` con explicación y estados en `frontend-ionic/src/services/notificacionesService.js`.
- [x] T013 [US1] Conectar la suscripción con `notificacionesService` en `frontend-ionic/src/services/notificacionesService.js`.
- [x] T014 [US1] Persistir y limpiar la suscripción al cerrar sesión en `frontend-ionic/src/services/notificacionesService.js`.


## Phase 4: User Story 2 - Recibir un aviso de nuevo favorito (Priority: P1)

**Goal**: Notificar al autor cuando alguien guarda su anuncio.

**Independent Test**: Guardar un favorito y comprobar la notificación del autor.

### Tests for User Story 2

- [x] T015 [P] [US2] Crear `backend/tests/push-favorito.test.js` y `frontend-ionic/tests/notificaciones/favorito.spec.js`.

### Implementation for User Story 2

- [x] T016 [US2] Conectar el envío en `favoritoService` en `backend/src/services/pushService.js`.
- [x] T017 [US2] Excluir al actor y a usuarios sin suscripción en `backend/src/services/pushService.js`.
- [x] T018 [US2] Definir el texto y los datos de la notificación en `backend/src/services/pushService.js`.


## Phase 5: User Story 3 - Recibir un aviso de nuevo mensaje (Priority: P1)

**Goal**: Notificar al destinatario cuando recibe un mensaje.

**Independent Test**: Enviar un mensaje y comprobar la notificación del destinatario.

### Tests for User Story 3

- [x] T019 [P] [US3] Crear `backend/tests/push-mensaje.test.js` y `frontend-ionic/tests/notificaciones/mensaje.spec.js`.

### Implementation for User Story 3

- [x] T020 [US3] Conectar el envío en `mensajeService` en `backend/src/services/pushService.js`.
- [x] T021 [US3] Excluir al actor y a usuarios sin suscripción en `backend/src/services/pushService.js`.
- [x] T022 [US3] Definir el texto y los datos de la notificación en `backend/src/services/pushService.js`.


## Phase 6: User Story 4 - Recibir un aviso de nueva valoración (Priority: P2)

**Goal**: Notificar al usuario valorado.

**Independent Test**: Valorar a un usuario y comprobar la notificación.

### Tests for User Story 4

- [x] T023 [P] [US4] Crear `backend/tests/push-valoracion.test.js` y `frontend-ionic/tests/notificaciones/valoracion.spec.js`.

### Implementation for User Story 4

- [x] T024 [US4] Conectar el envío en `valoracionService` en `backend/src/services/pushService.js`.
- [x] T025 [US4] Excluir al actor y a usuarios sin suscripción en `backend/src/services/pushService.js`.
- [x] T026 [US4] Definir el texto y los datos de la notificación en `backend/src/services/pushService.js`.


## Phase 7: User Story 5 - Gestionar la denegación y el logout (Priority: P1)

**Goal**: Mantener la suscripción coherente con el permiso y la sesión.

**Independent Test**: Denegar permiso, cerrar sesión y volver a iniciar sesión.

### Tests for User Story 5

- [x] T027 [P] [US5] Crear `frontend-ionic/tests/notificaciones/logout.spec.js`.

### Implementation for User Story 5

- [x] T028 [US5] Mostrar el estado denegado y la ayuda de configuración en `frontend-ionic/src/pages/PerfilNotificacionesPage.vue`.
- [x] T029 [US5] Eliminar o desactivar la suscripción al cerrar sesión en `frontend-ionic/src/services/notificacionesService.js`.
- [x] T030 [US5] Permitir reactivar la suscripción tras un nuevo login con permiso en `frontend-ionic/src/pages/PerfilNotificacionesPage.vue`.
- [ ] T031 [US5] Documentar y comprobar el requisito de PWA instalada en iOS en `docs/validacion.md`. **No aplicable: alcance Android.**


## Phase 8: Polish & Cross-Cutting Concerns

- [x] T032 Documentar los endpoints y la tabla en `backend/README.md` o `docs/`.
- [x] T033 Ejecutar `cd backend && npm test` y `cd frontend-ionic && npm run test:unit` en `backend/package.json`.
- [x] T034 Grabar el vídeo de recepción en móvil o emulador y actualizar `docs/validacion.md`.

## Dependencies & Execution Order

- **US1** depende de la configuración VAPID y del service worker.
- **US2**, **US3** y **US4** dependen de US1 y de los servicios de eventos.
- **US5** depende de US1 y del logout de 002.

## Parallel Example

- Las pruebas de los tres eventos pueden escribirse en paralelo.
- La integración de favoritos, mensajes y valoraciones puede hacerse en paralelo.
- La configuración de permisos y el service worker pueden avanzar en paralelo.

## Implementation Strategy

1. Configurar VAPID, tabla y endpoints.
2. Implementar suscripción y service worker.
3. Conectar los tres eventos.
4. Validar permisos, logout, backend y vídeo.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
