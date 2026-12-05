# Tasks: Favoritos y recurso secundario

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/005-favoritos-tabs/`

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

- [x] T001 Crear `frontend-ionic/src/pages/FavoritosPage.vue` y `src/components/favoritos/`.
- [x] T002 Crear `frontend-ionic/src/services/favoritosService.js` y `src/stores/favoritos.js`.
- [x] T003 Añadir la tab Favoritos en `frontend-ionic/src/components/layout/AppTabs.vue` y el router.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T004 Implementar `favoritosService` con listar, añadir y quitar en `frontend-ionic/src/services/favoritosService.js`.
- [x] T005 Implementar `stores/favoritos.js` con lista, paginación y actualización en `frontend-ionic/src/stores/favoritos.js`.
- [x] T006 Crear `frontend-ionic/src/components/favoritos/BotonFavorito.vue` y `frontend-ionic/src/components/favoritos/BotonQuitarFavorito.vue`.
- [x] T007 Conectar el detalle de anuncio con el estado `es_favorito` en `frontend-ionic/src/components/favoritos/BotonFavorito.vue`.
- [x] T008 Crear `frontend-ionic/src/components/catalog/AnuncioCard.vue` reutilizable para la lista de favoritos.

## Phase 3: User Story 1 - Guardar y quitar favoritos desde el detalle (Priority: P1)

**Goal**: Añadir o quitar un anuncio ajeno de favoritos.

**Independent Test**: Añadir y quitar un favorito y comprobar el botón.

### Tests for User Story 1

- [x] T009 [P] [US1] Crear `frontend-ionic/tests/favoritos/botonFavorito.spec.js`.
- [x] T010 [P] [US1] Crear `frontend-ionic/tests/favoritos/favoritosService.spec.js` y `frontend-ionic/tests/favoritos/favoritosStore.spec.js`.

### Implementation for User Story 1

- [x] T011 [US1] Implementar `BotonFavorito.vue` con estado y acción en `frontend-ionic/src/components/favoritos/BotonFavorito.vue`.
- [x] T012 [US1] Conectar añadir/quitar con `favoritosService` y el store en `frontend-ionic/src/stores/favoritos.js`.
- [x] T013 [US1] Ocultar la acción para el autor y manejar errores en `frontend-ionic/src/pages/FavoritosPage.vue`.


## Phase 4: User Story 2 - Consultar la sección de favoritos (Priority: P1)

**Goal**: Ver los anuncios guardados con datos básicos y paginación.

**Independent Test**: Abrir Favoritos, abrir un detalle y volver.

### Tests for User Story 2

- [x] T014 [P] [US2] Crear `frontend-ionic/tests/favoritos/favoritosView.spec.js`.

### Implementation for User Story 2

- [x] T015 [US2] Implementar `FavoritosPage.vue` con lista, refresco, vacío y error en `frontend-ionic/src/pages/FavoritosPage.vue`.
- [x] T016 [US2] Reutilizar `AnuncioCard.vue` y `usePaginacionMovil` en `frontend-ionic/src/components/catalog/AnuncioCard.vue`.
- [x] T017 [US2] Conservar la posición al abrir y volver del detalle en `frontend-ionic/src/pages/FavoritosPage.vue`.


## Phase 5: User Story 3 - Quitar un favorito desde la lista (Priority: P2)

**Goal**: Quitar un favorito desde la propia lista con confirmación.

**Independent Test**: Cancelar y confirmar el quitado desde la lista.

### Tests for User Story 3

- [x] T018 [P] [US3] Crear `frontend-ionic/tests/favoritos/favoritosListActions.spec.js`.

### Implementation for User Story 3

- [x] T019 [US3] Implementar `BotonQuitarFavorito.vue` con `IonAlert` en `frontend-ionic/src/components/favoritos/BotonQuitarFavorito.vue`.
- [x] T020 [US3] Actualizar la lista y el botón sin recargar en `frontend-ionic/src/pages/FavoritosPage.vue`.
- [x] T021 [US3] Mostrar toast y manejar errores en `frontend-ionic/src/components/favoritos/BotonQuitarFavorito.vue`.


## Phase 6: Polish & Cross-Cutting Concerns

- [x] T022 Revisar accesibilidad de la tab y de los botones de favorito en `frontend-ionic/src/pages/FavoritosPage.vue`.
- [x] T023 Ejecutar `cd frontend-ionic && npm run test:unit` y `npm run build` en `frontend-ionic/package.json`.
- [x] T024 Actualizar `README.md` y `docs/validacion.md` con las comprobaciones de favoritos.

## Dependencies & Execution Order

- **US1** depende del servicio y del botón.
- **US2** depende de la tab y del store.
- **US3** depende de US2 para tener la lista.

## Parallel Example

- Las pruebas de alta/baja y de lista pueden escribirse en paralelo.
- `BotonFavorito.vue` y `BotonQuitarFavorito.vue` pueden implementarse en paralelo.
- La tab y el store pueden prepararse antes de las acciones.

## Implementation Strategy

1. Implementar servicio, store y tab.
2. Completar alta/baja desde detalle.
3. Añadir la lista y el quitado desde la lista.
4. Validar estados, accesibilidad y build.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
