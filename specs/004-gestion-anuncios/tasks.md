# Tasks: Gestión de anuncios

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/004-gestion-anuncios/`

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

- [x] T001 Crear `frontend-ionic/src/pages/AnuncioCrearPage.vue`, `AnuncioEditarPage.vue` y `src/components/anuncios/`.
- [x] T002 Extender `frontend-ionic/src/services/anunciosService.js` con crear, editar, eliminar y cambiar estado.
- [x] T003 Crear `frontend-ionic/src/composables/useCambiosSinGuardar.js`.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T004 Implementar las operaciones de gestión en `anunciosService` en `frontend-ionic/src/services/anunciosService.js`.
- [x] T005 Extender `frontend-ionic/src/stores/anuncios.js` con creación, edición, borrado y estado.
- [x] T006 Crear `frontend-ionic/src/components/anuncios/AnuncioForm.vue` con campos y validaciones.
- [x] T007 Crear `frontend-ionic/src/components/anuncios/CampoImagen.vue` con previsualización y selector de archivo.
- [x] T008 Crear `frontend-ionic/src/components/anuncios/AccionesAnuncio.vue` con acciones de autor.

## Phase 3: User Story 1 - Crear un anuncio (Priority: P1)

**Goal**: Publicar un anuncio con datos válidos e imagen opcional.

**Independent Test**: Crear un anuncio válido y comprobar detalle y listado; probar datos inválidos.

### Tests for User Story 1

- [x] T009 [P] [US1] Crear `frontend-ionic/tests/gestion/anuncioForm.spec.js` con válido e inválido.
- [x] T010 [P] [US1] Crear `frontend-ionic/tests/gestion/anunciosService.spec.js` con las operaciones de gestión.

### Implementation for User Story 1

- [x] T011 [US1] Implementar `frontend-ionic/src/pages/AnuncioCrearPage.vue` y el formulario de creación.
- [x] T012 [US1] Enviar `FormData` cuando hay imagen y JSON cuando no la hay en `frontend-ionic/src/components/anuncios/AnuncioForm.vue`.
- [x] T013 [US1] Tras crear, mostrar toast, abrir el detalle y actualizar el listado en `frontend-ionic/src/pages/AnuncioCrearPage.vue`.


## Phase 4: User Story 2 - Editar un anuncio (Priority: P1)

**Goal**: Editar los campos modificados y sustituir la imagen si se indica.

**Independent Test**: Editar un anuncio propio y comprobar la actualización en detalle y listado.

### Tests for User Story 2

- [x] T014 [P] [US2] Crear `frontend-ionic/tests/gestion/editarAnuncio.spec.js`.

### Implementation for User Story 2

- [x] T015 [US2] Implementar `frontend-ionic/src/pages/AnuncioEditarPage.vue` con valores actuales.
- [x] T016 [US2] Enviar solo campos modificados y `multipart/form-data` si hay imagen nueva en `frontend-ionic/src/components/anuncios/AnuncioForm.vue`.
- [x] T017 [US2] Actualizar store, detalle y listado tras la edición en `frontend-ionic/src/stores/anuncios.js`.


## Phase 5: User Story 3 - Cancelar una edición (Priority: P1)

**Goal**: Descartar cambios locales sin enviar operaciones.

**Independent Test**: Cancelar una edición con cambios y comprobar que no se envía nada.

### Tests for User Story 3

- [x] T018 [P] [US3] Crear `frontend-ionic/tests/gestion/cancelarEdicion.spec.js`.

### Implementation for User Story 3

- [x] T019 [US3] Implementar la confirmación de descarte con `IonAlert` en `frontend-ionic/src/pages/AnuncioEditarPage.vue`.
- [x] T020 [US3] Restaurar valores originales y limpiar errores e imagen nueva en `frontend-ionic/src/components/anuncios/AnuncioForm.vue`.
- [x] T021 [US3] Conectar cancelar y el botón atrás con el mismo comportamiento en `frontend-ionic/src/pages/AnuncioEditarPage.vue`.


## Phase 6: User Story 4 - Eliminar un anuncio (Priority: P1)

**Goal**: Eliminar un anuncio propio con confirmación y actualizar la interfaz.

**Independent Test**: Cancelar y confirmar la eliminación y comprobar el listado.

### Tests for User Story 4

- [x] T022 [P] [US4] Crear `frontend-ionic/tests/gestion/confirmaciones.spec.js`.

### Implementation for User Story 4

- [x] T023 [US4] Implementar `IonAlert` de confirmación con el título del anuncio en `frontend-ionic/src/components/anuncios/AccionesAnuncio.vue`.
- [x] T024 [US4] Eliminar en el store, quitar el detalle de la pila y volver al listado en `frontend-ionic/src/stores/anuncios.js`.
- [x] T025 [US4] Mostrar toast y manejar `403`, `404`, `401` y error de conexión en `frontend-ionic/src/components/anuncios/AnuncioForm.vue`.


## Phase 7: User Story 5 - Cambiar el estado del anuncio (Priority: P2)

**Goal**: Alternar entre disponible y vendido.

**Independent Test**: Marcar como vendido y volver a disponible y comprobar el listado.

### Tests for User Story 5

- [x] T026 [P] [US5] Crear `frontend-ionic/tests/gestion/estadoAnuncio.spec.js`.

### Implementation for User Story 5

- [x] T027 [US5] Añadir la acción de estado en `AccionesAnuncio.vue` y el store en `frontend-ionic/src/stores/anuncios.js`.
- [x] T028 [US5] Pedir confirmación antes de marcar como vendido en `frontend-ionic/src/components/anuncios/AccionesAnuncio.vue`.
- [x] T029 [US5] Actualizar detalle y listado tras el cambio en `frontend-ionic/src/pages/AnuncioDetallePage.vue`.


## Phase 8: Polish & Cross-Cutting Concerns

- [x] T030 Revisar teclado decimal, errores por campo y accesibilidad de formularios en `frontend-ionic/src/components/anuncios/AnuncioForm.vue`.
- [x] T031 Ejecutar `cd frontend-ionic && npm run test:unit` y `npm run build` en `frontend-ionic/package.json`.
- [x] T032 Actualizar `README.md` y `docs/validacion.md` con las comprobaciones de gestión.

## Dependencies & Execution Order

- **US1** depende del formulario y del servicio de creación.
- **US2** depende de US1 y del detalle.
- **US3** depende de US2.
- **US4** y **US5** dependen del detalle y del store de anuncios.

## Parallel Example

- Las pruebas de crear, editar, cancelar, eliminar y estado pueden escribirse en paralelo.
- `AnuncioForm.vue`, `CampoImagen.vue` y `AccionesAnuncio.vue` pueden implementarse en paralelo.
- Las acciones de eliminar y cambiar estado pueden implementarse en paralelo una vez creado el detalle.

## Implementation Strategy

1. Implementar el formulario y las operaciones del servicio.
2. Completar crear y editar.
3. Añadir cancelar, eliminar y cambiar estado.
4. Validar formularios, confirmaciones y build.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
