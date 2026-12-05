# Tasks: Perfil propio

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/006-perfil/`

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

- [x] T001 Crear `frontend-ionic/src/pages/PerfilPage.vue` y `src/components/perfil/`.
- [x] T002 Crear `frontend-ionic/src/services/usuariosService.js` y `src/stores/perfil.js`.
- [x] T003 Añadir la tab Perfil en `frontend-ionic/src/components/layout/AppTabs.vue` y el router.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T004 Implementar `usuariosService` con perfil, edición y anuncios propios en `frontend-ionic/src/services/usuariosService.js`.
- [x] T005 Implementar `stores/perfil.js` con usuario, anuncios y estados en `frontend-ionic/src/stores/perfil.js`.
- [x] T006 Crear `frontend-ionic/src/components/perfil/PerfilDatos.vue` y `frontend-ionic/src/components/perfil/PerfilForm.vue`.
- [x] T007 Crear `frontend-ionic/src/components/perfil/CambioContrasenaForm.vue` y `frontend-ionic/src/components/perfil/MisAnunciosSection.vue`.

## Phase 3: User Story 1 - Consultar mi perfil (Priority: P1)

**Goal**: Mostrar datos personales y reputación.

**Independent Test**: Abrir Perfil y comprobar todos los datos.

### Tests for User Story 1

- [x] T008 [P] [US1] Crear `frontend-ionic/tests/perfil/perfilView.spec.js`.
- [x] T009 [P] [US1] Crear `frontend-ionic/tests/perfil/perfilStore.spec.js` con carga, edición y limpieza.

### Implementation for User Story 1

- [x] T010 [US1] Implementar `PerfilPage.vue` y `PerfilDatos.vue` en `frontend-ionic/src/components/perfil/PerfilDatos.vue`.
- [x] T011 [US1] Cargar perfil con estado de carga y error en `frontend-ionic/src/pages/PerfilPage.vue`.
- [x] T012 [US1] Mostrar email solo al propio usuario en `frontend-ionic/src/pages/PerfilPage.vue`.


## Phase 4: User Story 2 - Editar nombre y biografía (Priority: P1)

**Goal**: Actualizar los datos editables del perfil.

**Independent Test**: Guardar cambios válidos e inválidos.

### Tests for User Story 2

- [x] T013 [P] [US2] Crear `frontend-ionic/tests/perfil/perfilForm.spec.js`.

### Implementation for User Story 2

- [x] T014 [US2] Implementar `PerfilForm.vue` con validación y errores por campo en `frontend-ionic/src/components/perfil/PerfilForm.vue`.
- [x] T015 [US2] Guardar cambios en `usuariosService` y actualizar el store en `frontend-ionic/src/stores/perfil.js`.
- [x] T016 [US2] Mostrar toast y conservar datos ante fallo en `frontend-ionic/src/components/perfil/PerfilForm.vue`.


## Phase 5: User Story 3 - Cambiar la contraseña (Priority: P2)

**Goal**: Cambiar la contraseña con la actual y una nueva válida.

**Independent Test**: Probar contraseña actual correcta e incorrecta.

### Tests for User Story 3

- [x] T017 [P] [US3] Crear `frontend-ionic/tests/perfil/cambioContrasena.spec.js`.

### Implementation for User Story 3

- [x] T018 [US3] Implementar `CambioContrasenaForm.vue` en `frontend-ionic/src/components/perfil/CambioContrasenaForm.vue`.
- [x] T019 [US3] Validar longitud mínima y errores del sistema en `frontend-ionic/src/pages/PerfilPage.vue`.
- [x] T020 [US3] No cerrar sesión ante contraseña actual incorrecta en `frontend-ionic/src/components/perfil/CambioContrasenaForm.vue`.


## Phase 6: User Story 4 - Consultar mis anuncios (Priority: P1)

**Goal**: Ver los anuncios propios con paginación.

**Independent Test**: Abrir la lista, cargar más y abrir un detalle.

### Tests for User Story 4

- [x] T021 [P] [US4] Crear `frontend-ionic/tests/perfil/misAnuncios.spec.js`.

### Implementation for User Story 4

- [x] T022 [US4] Implementar `MisAnunciosSection.vue` con paginación móvil en `frontend-ionic/src/components/perfil/MisAnunciosSection.vue`.
- [x] T023 [US4] Incluir anuncios vendidos y estado vacío con acción de crear en `frontend-ionic/src/components/perfil/MisAnunciosSection.vue`.
- [x] T024 [US4] Conservar la posición al volver del detalle en `frontend-ionic/src/components/perfil/MisAnunciosSection.vue`.


## Phase 7: User Story 5 - Acceder a preferencias y sesión (Priority: P2)

**Goal**: Acceder a tema, notificaciones, perfil público y logout.

**Independent Test**: Comprobar los cuatro accesos desde Perfil.

### Tests for User Story 5

- [x] T025 [P] [US5] Crear `frontend-ionic/tests/perfil/preferencias.spec.js`.

### Implementation for User Story 5

- [x] T026 [US5] Añadir enlaces a tema, notificaciones y perfil público en `frontend-ionic/src/pages/PerfilPage.vue`.
- [x] T027 [US5] Conectar el logout de 002 en `frontend-ionic/src/pages/PerfilPage.vue`.
- [x] T028 [US5] Revisar accesibilidad de los accesos en `frontend-ionic/src/pages/PerfilPage.vue`.


## Phase 8: Polish & Cross-Cutting Concerns

- [x] T029 Revisar accesibilidad de formularios y listas del perfil en `frontend-ionic/src/pages/PerfilPage.vue`.
- [x] T030 Ejecutar `cd frontend-ionic && npm run test:unit` y `npm run build` en `frontend-ionic/package.json`.
- [x] T031 Actualizar `README.md` y `docs/validacion.md` con las comprobaciones del perfil.

## Dependencies & Execution Order

- **US1** depende del servicio y del store.
- **US2** y **US3** dependen de US1.
- **US4** depende del listado de anuncios propios.
- **US5** depende de los enlaces de preferencias y del logout.

## Parallel Example

- Las pruebas de perfil, edición, contraseña y anuncios pueden escribirse en paralelo.
- `PerfilDatos.vue`, `PerfilForm.vue` y `CambioContrasenaForm.vue` pueden implementarse en paralelo.
- `MisAnunciosSection.vue` puede avanzar con el listado de 003.

## Implementation Strategy

1. Implementar servicio, store y tab.
2. Completar consulta y edición.
3. Añadir contraseña y anuncios propios.
4. Validar accesibilidad, pruebas y build.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
