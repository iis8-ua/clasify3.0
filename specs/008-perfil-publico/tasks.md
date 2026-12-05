# Tasks: Perfil público

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/008-perfil-publico/`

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

- [x] T001 Crear `frontend-ionic/src/pages/PerfilPublicoPage.vue` y `src/components/perfil-publico/`.
- [x] T002 Crear `frontend-ionic/src/services/perfilPublicoService.js` y `src/stores/perfilPublico.js`.
- [x] T003 Añadir la ruta de perfil público al router en `frontend-ionic/src/router/routes.js`.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T004 Implementar `perfilPublicoService` con perfil, anuncios y valoraciones en `frontend-ionic/src/services/perfilPublicoService.js`.
- [x] T005 Implementar `stores/perfilPublico.js` con datos y listas en `frontend-ionic/src/stores/perfilPublico.js`.
- [x] T006 Crear `frontend-ionic/src/components/perfil-publico/PerfilPublicoDatos.vue`, `frontend-ionic/src/components/perfil-publico/AnunciosUsuario.vue` y `frontend-ionic/src/components/perfil-publico/ValoracionesRecibidas.vue`.
- [x] T007 Conectar enlaces desde detalle, mensajería y valoraciones en `frontend-ionic/src/pages/PerfilPublicoPage.vue`.

## Phase 3: User Story 1 - Consultar el perfil público (Priority: P1)

**Goal**: Mostrar datos públicos y reputación sin email.

**Independent Test**: Abrir un perfil público desde el autor y comprobar los datos.

### Tests for User Story 1

- [x] T008 [P] [US1] Crear `frontend-ionic/tests/perfil-publico/perfilPublicoView.spec.js`.
- [x] T009 [P] [US1] Crear `frontend-ionic/tests/perfil-publico/perfilPublicoService.spec.js`.

### Implementation for User Story 1

- [x] T010 [US1] Implementar `PerfilPublicoPage.vue` y `PerfilPublicoDatos.vue` en `frontend-ionic/src/components/perfil-publico/PerfilPublicoDatos.vue`.
- [x] T011 [US1] Cargar perfil con estados de carga, error y no encontrado en `frontend-ionic/src/pages/PerfilPublicoPage.vue`.
- [x] T012 [US1] No mostrar email ni datos privados en `frontend-ionic/src/pages/PerfilPublicoPage.vue`.


## Phase 4: User Story 2 - Ver los anuncios publicados (Priority: P1)

**Goal**: Mostrar anuncios del usuario, incluidos vendidos.

**Independent Test**: Abrir un anuncio del perfil y volver.

### Tests for User Story 2

- [x] T013 [P] [US2] Crear `frontend-ionic/tests/perfil-publico/anunciosUsuario.spec.js`.

### Implementation for User Story 2

- [x] T014 [US2] Implementar `AnunciosUsuario.vue` con paginación móvil en `frontend-ionic/src/components/perfil-publico/AnunciosUsuario.vue`.
- [x] T015 [US2] Reutilizar `AnuncioCard.vue` y el detalle en `frontend-ionic/src/components/catalog/AnuncioCard.vue`.
- [x] T016 [US2] Conservar la posición al volver en `frontend-ionic/src/pages/PerfilPublicoPage.vue`.


## Phase 5: User Story 3 - Consultar valoraciones recibidas (Priority: P2)

**Goal**: Mostrar valoraciones de solo lectura.

**Independent Test**: Abrir un perfil con valoraciones y comprobar la lista.

### Tests for User Story 3

- [x] T017 [P] [US3] Crear `frontend-ionic/tests/perfil-publico/valoracionesRecibidas.spec.js`.

### Implementation for User Story 3

- [x] T018 [US3] Implementar `ValoracionesRecibidas.vue` con paginación en `frontend-ionic/src/components/perfil-publico/ValoracionesRecibidas.vue`.
- [x] T019 [US3] Reutilizar `ValoracionItem.vue` de 009 en `frontend-ionic/src/components/valoraciones/ValoracionItem.vue`.
- [x] T020 [US3] Mostrar estado vacío si no hay valoraciones en `frontend-ionic/src/pages/PerfilPublicoPage.vue`.


## Phase 6: User Story 4 - Contactar o valorar desde el perfil (Priority: P2)

**Goal**: Ofrecer acciones de contacto y valoración cuando corresponda.

**Independent Test**: Pulsar contactar y valorar desde un perfil ajeno.

### Tests for User Story 4

- [x] T021 [P] [US4] Crear `frontend-ionic/tests/perfil-publico/acciones.spec.js`.

### Implementation for User Story 4

- [x] T022 [US4] Añadir acciones de contacto y valoración al perfil público en `frontend-ionic/src/pages/PerfilPublicoPage.vue`.
- [x] T023 [US4] Conectar con 007 y 009 sin duplicar formularios en `frontend-ionic/src/pages/PerfilPublicoPage.vue`.
- [x] T024 [US4] Ocultar acciones en el perfil propio en `frontend-ionic/src/pages/PerfilPage.vue`.


## Phase 7: Polish & Cross-Cutting Concerns

- [x] T025 Revisar privacidad, accesibilidad y enlaces del perfil público en `frontend-ionic/src/pages/PerfilPublicoPage.vue`.
- [x] T026 Ejecutar `cd frontend-ionic && npm run test:unit` y `npm run build` en `frontend-ionic/package.json`.
- [x] T027 Actualizar `README.md` y `docs/validacion.md` con las comprobaciones del perfil público.

## Dependencies & Execution Order

- **US1** depende del servicio y de la ruta.
- **US2** depende de US1 y del detalle.
- **US3** depende de US1 y de 009.
- **US4** depende de 007 y 009.

## Parallel Example

- Las pruebas de perfil, anuncios, valoraciones y acciones pueden escribirse en paralelo.
- `PerfilPublicoDatos.vue`, `AnunciosUsuario.vue` y `ValoracionesRecibidas.vue` pueden implementarse en paralelo.
- Los enlaces desde detalle y mensajería pueden añadirse en paralelo.

## Implementation Strategy

1. Implementar servicio, store y ruta.
2. Completar datos públicos y anuncios.
3. Añadir valoraciones y acciones.
4. Validar privacidad, accesibilidad y build.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
