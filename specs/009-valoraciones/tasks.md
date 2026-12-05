# Tasks: Valoraciones

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/009-valoraciones/`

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

- [x] T001 Crear `frontend-ionic/src/components/valoraciones/` con formulario, item y lista.
- [x] T002 Crear `frontend-ionic/src/services/valoracionesService.js` y `src/stores/valoraciones.js`.
- [x] T003 Conectar el formulario en `PerfilPublicoPage.vue` y las listas en perfil propio/público en `frontend-ionic/src/pages/PerfilPublicoPage.vue`.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T004 Implementar `valoracionesService` con listar, crear/actualizar y eliminar en `frontend-ionic/src/services/valoracionesService.js`.
- [x] T005 Implementar `stores/valoraciones.js` con listas y mutaciones en `frontend-ionic/src/stores/valoraciones.js`.
- [x] T006 Crear `frontend-ionic/src/components/valoraciones/ValoracionItem.vue` y `frontend-ionic/src/components/valoraciones/ListaValoraciones.vue`.
- [x] T007 Crear `FormularioValoracion.vue` con puntuación y comentario en `frontend-ionic/src/components/valoraciones/FormularioValoracion.vue`.
- [x] T008 Crear `frontend-ionic/src/components/valoraciones/MisValoracionesSection.vue`.

## Phase 3: User Story 1 - Valorar a otro usuario (Priority: P1)

**Goal**: Crear una valoración con puntuación y comentario.

**Independent Test**: Valorar a otro usuario y comprobar el perfil.

### Tests for User Story 1

- [x] T009 [P] [US1] Crear `frontend-ionic/tests/valoraciones/formularioValoracion.spec.js`.
- [x] T010 [P] [US1] Crear `frontend-ionic/tests/valoraciones/valoracionesService.spec.js`.

### Implementation for User Story 1

- [x] T011 [US1] Implementar `FormularioValoracion.vue` en `frontend-ionic/src/components/valoraciones/FormularioValoracion.vue`.
- [x] T012 [US1] Conectar `PUT /usuarios/:id/valoracion` y actualizar perfil y listas en `frontend-ionic/src/components/valoraciones/FormularioValoracion.vue`.
- [x] T013 [US1] Validar puntuación 1-5 y comentario máximo 500 en `frontend-ionic/src/components/valoraciones/FormularioValoracion.vue`.
- [x] T014 [US1] Bloquear la autovaloración en `frontend-ionic/src/components/valoraciones/FormularioValoracion.vue`.


## Phase 4: User Story 2 - Actualizar mi valoración (Priority: P2)

**Goal**: Editar la valoración existente sin duplicarla.

**Independent Test**: Volver a valorar al mismo usuario y comprobar la actualización.

### Tests for User Story 2

- [x] T015 [P] [US2] Crear `frontend-ionic/tests/valoraciones/actualizarValoracion.spec.js`.

### Implementation for User Story 2

- [x] T016 [US2] Cargar la valoración existente en el formulario en `frontend-ionic/src/components/valoraciones/FormularioValoracion.vue`.
- [x] T017 [US2] Enviar la actualización y actualizar las listas en `frontend-ionic/src/components/valoraciones/FormularioValoracion.vue`.
- [x] T018 [US2] Manejar errores de permisos y sesión en `frontend-ionic/src/components/valoraciones/FormularioValoracion.vue`.


## Phase 5: User Story 3 - Eliminar mi valoración (Priority: P2)

**Goal**: Eliminar una valoración propia con confirmación.

**Independent Test**: Cancelar y confirmar la eliminación.

### Tests for User Story 3

- [x] T019 [P] [US3] Crear `frontend-ionic/tests/valoraciones/eliminarValoracion.spec.js`.

### Implementation for User Story 3

- [x] T020 [US3] Añadir la acción de eliminar en `ValoracionItem.vue` en `frontend-ionic/src/components/valoraciones/ValoracionItem.vue`.
- [x] T021 [US3] Confirmar con `IonAlert` y actualizar listas en `frontend-ionic/src/components/valoraciones/ValoracionItem.vue`.
- [x] T022 [US3] Mostrar toast y manejar errores en `frontend-ionic/src/components/valoraciones/ValoracionItem.vue`.


## Phase 6: User Story 4 - Consultar valoraciones recibidas y escritas (Priority: P1)

**Goal**: Ver recibidas y escritas en el perfil propio y recibidas en el público.

**Independent Test**: Abrir las listas y comprobar paginación y enlaces.

### Tests for User Story 4

- [x] T023 [P] [US4] Crear `frontend-ionic/tests/valoraciones/listas.spec.js`.

### Implementation for User Story 4

- [x] T024 [US4] Implementar `MisValoracionesSection.vue` y las listas del perfil propio en `frontend-ionic/src/components/valoraciones/MisValoracionesSection.vue`.
- [x] T025 [US4] Reutilizar `ListaValoraciones.vue` en el perfil público en `frontend-ionic/src/components/valoraciones/ListaValoraciones.vue`.
- [x] T026 [US4] Añadir paginación y enlaces al perfil del autor en `frontend-ionic/src/components/valoraciones/ListaValoraciones.vue`.


## Phase 7: Polish & Cross-Cutting Concerns

- [x] T027 Revisar accesibilidad del formulario y de las listas en `frontend-ionic/src/components/valoraciones/FormularioValoracion.vue`.
- [x] T028 Ejecutar `cd frontend-ionic && npm run test:unit` y `npm run build` en `frontend-ionic/package.json`.
- [x] T029 Actualizar `README.md` y `docs/validacion.md` con las comprobaciones de valoraciones.

## Dependencies & Execution Order

- **US1** depende del formulario y del servicio.
- **US2** y **US3** dependen de US1.
- **US4** depende de las listas y de los perfiles.

## Parallel Example

- Las pruebas de crear, actualizar, eliminar y listar pueden escribirse en paralelo.
- `FormularioValoracion.vue`, `ValoracionItem.vue` y `ListaValoraciones.vue` pueden implementarse en paralelo.
- Las listas del perfil propio y público comparten componentes.

## Implementation Strategy

1. Implementar servicio, store y componentes.
2. Completar crear y actualizar.
3. Añadir eliminar y listas.
4. Validar accesibilidad, pruebas y build.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
