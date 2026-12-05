# Tasks: Catálogo móvil de anuncios

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/003-catalogo-movil/`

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

- [x] T001 Crear `frontend-ionic/src/pages/AnunciosListadoPage.vue`, `AnuncioDetallePage.vue` y `src/components/catalog/`.
- [x] T002 Crear `frontend-ionic/src/services/anunciosService.js`, `categoriasService.js` y los stores `anuncios.js` y `categorias.js`.
- [x] T003 Crear `frontend-ionic/src/composables/usePaginacionMovil.js`.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T004 Implementar `anunciosService` con listado, detalle, filtros y paginación en `frontend-ionic/src/services/anunciosService.js`.
- [x] T005 Implementar `categoriasService` con el catálogo real en `frontend-ionic/src/services/categoriasService.js`.
- [x] T006 Implementar `stores/anuncios.js` con listado, filtros, detalle y estados en `frontend-ionic/src/stores/anuncios.js`.
- [x] T007 Implementar `stores/categorias.js` y el mapa `id → nombre` en `frontend-ionic/src/stores/categorias.js`.
- [x] T008 Crear `frontend-ionic/src/components/catalog/AnuncioCard.vue` y los componentes comunes de precio, fecha e imagen.
- [x] T009 Crear `frontend-ionic/src/components/common/PriceText.vue`, `frontend-ionic/src/components/common/DateText.vue` y `frontend-ionic/src/components/common/ImageWithFallback.vue`.

## Phase 3: User Story 1 - Explorar el listado de anuncios (Priority: P1)

**Goal**: Mostrar el listado principal con datos básicos y refresco.

**Independent Test**: Abrir Anuncios, comprobar tarjetas, refrescar y abrir un detalle.

### Tests for User Story 1

- [x] T010 [P] [US1] Crear `frontend-ionic/tests/catalog/catalogList.spec.js` y `pagination.spec.js`.
- [x] T011 [P] [US1] Crear `frontend-ionic/tests/catalog/anunciosService.spec.js` y `frontend-ionic/tests/catalog/anunciosStore.spec.js`.

### Implementation for User Story 1

- [x] T012 [US1] Implementar `frontend-ionic/src/pages/AnunciosListadoPage.vue` con `ion-list` y `ion-refresher`.
- [x] T013 [US1] Implementar `frontend-ionic/src/components/catalog/AnuncioCard.vue` con título, precio, imagen, estado y fecha.
- [x] T014 [US1] Conectar el estado del store con carga, vacío, error y actualización tras operaciones en `frontend-ionic/src/stores/anuncios.js`.


## Phase 4: User Story 2 - Consultar el detalle de un anuncio (Priority: P1)

**Goal**: Mostrar la información completa y las acciones del autor.

**Independent Test**: Abrir un detalle, comprobar datos y volver conservando la lista.

### Tests for User Story 2

- [x] T015 [P] [US2] Crear `frontend-ionic/tests/catalog/catalogDetail.spec.js`.

### Implementation for User Story 2

- [x] T016 [US2] Implementar `frontend-ionic/src/pages/AnuncioDetallePage.vue` con datos, autor, categoría y favoritos.
- [x] T017 [US2] Mostrar acciones de autor solo si `id_autor` coincide con la sesión en `frontend-ionic/src/pages/AnuncioDetallePage.vue`.
- [x] T018 [US2] Implementar compartir y las secciones de relacionados y “Más de este vendedor” en `frontend-ionic/src/pages/AnuncioDetallePage.vue`.
- [x] T019 [US2] Crear `frontend-ionic/src/components/catalog/CompartirAnuncio.vue` y `frontend-ionic/src/components/catalog/AnunciosRelacionados.vue`.


## Phase 5: User Story 3 - Buscar y filtrar anuncios (Priority: P2)

**Goal**: Permitir búsqueda por texto y filtros por categoría, estado y orden.

**Independent Test**: Aplicar texto y filtros, comprobar resultados y limpiar.

### Tests for User Story 3

- [x] T020 [P] [US3] Crear `frontend-ionic/tests/catalog/catalogFilters.spec.js`.

### Implementation for User Story 3

- [x] T021 [US3] Implementar `frontend-ionic/src/components/catalog/FiltrosModal.vue` con búsqueda y filtros.
- [x] T022 [US3] Conectar los filtros con el store y el reinicio a la página 1 en `frontend-ionic/src/stores/anuncios.js`.
- [x] T023 [US3] Añadir la indicación de filtros activos y el estado vacío específico en `frontend-ionic/src/components/catalog/FiltrosModal.vue`.


## Phase 6: User Story 4 - Recorrer todas las páginas (Priority: P2)

**Goal**: Cargar más anuncios al llegar al final y manejar el fin y los errores.

**Independent Test**: Desplazarse al final, cargar más, llegar al final y simular un fallo.

### Tests for User Story 4

- [x] T024 [P] [US4] Crear `frontend-ionic/tests/catalog/pagination.spec.js` y `catalogPageError.spec.js`.

### Implementation for User Story 4

- [x] T025 [US4] Implementar `frontend-ionic/src/composables/usePaginacionMovil.js` con carga acumulativa y fin de listado.
- [x] T026 [US4] Conectar `ion-infinite-scroll` y el error de página adicional en `AnunciosListadoPage.vue` en `frontend-ionic/src/pages/AnunciosListadoPage.vue`.
- [x] T027 [US4] Conservar filtros, orden y posición al volver desde el detalle en `frontend-ionic/src/pages/AnuncioDetallePage.vue`.


## Phase 7: Polish & Cross-Cutting Concerns

- [x] T028 Revisar accesibilidad de listado, detalle y filtros en `frontend-ionic/src/pages/AnuncioDetallePage.vue`.
- [x] T029 Ejecutar `cd frontend-ionic && npm run test:unit` y `npm run build` en `frontend-ionic/package.json`.
- [x] T030 Actualizar `README.md` y `docs/validacion.md` con las comprobaciones del catálogo.

## Dependencies & Execution Order

- **US1** depende de los servicios y stores de catálogo.
- **US2** depende de US1 para abrir el detalle desde la lista.
- **US3** depende de US1 y del catálogo de categorías.
- **US4** depende de US1 y del composable de paginación.

## Parallel Example

- Las pruebas de listado, detalle, filtros y paginación pueden escribirse en paralelo.
- `AnuncioCard.vue`, `FiltrosModal.vue` y los componentes comunes pueden implementarse en paralelo.
- Los servicios de anuncios y categorías pueden implementarse en paralelo.

## Implementation Strategy

1. Implementar servicios y stores.
2. Completar listado y detalle.
3. Añadir búsqueda, filtros y paginación móvil.
4. Validar estados, accesibilidad y build.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
