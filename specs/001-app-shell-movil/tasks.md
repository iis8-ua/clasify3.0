# Tasks: App shell móvil de Clasify

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/001-app-shell-movil/`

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

- [x] T001 Crear la estructura `frontend-ionic/src/{pages,components,stores,services,router,theme,composables,tests}` según el plan.
- [x] T002 Configurar `frontend-ionic/package.json` con Ionic Vue, Vue, Vite, Pinia, Ionic Router y Vitest.
- [x] T003 Crear `frontend-ionic/.env.example` con `VITE_API_URL=http://localhost:3000/clasify_api`.
- [x] T004 Configurar `frontend-ionic/vite.config.js` con el plugin de Vue y el entorno de pruebas jsdom.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T005 Crear `frontend-ionic/src/main.js` con IonicVue, Pinia y el router.
- [x] T006 Crear `frontend-ionic/src/App.vue` con `ion-app` y `ion-router-outlet`.
- [x] T007 Crear `frontend-ionic/src/router/index.js`, `routes.js` y `guards.js` con las cuatro tabs y la redirección al login.
- [x] T008 Crear `frontend-ionic/src/theme/variables.css` y `theme.js` con tema claro/oscuro y persistencia.
- [x] T009 Crear `frontend-ionic/src/services/http.js` con `VITE_API_URL`, cabecera de sesión y normalización de errores.
- [x] T010 Crear `frontend-ionic/src/stores/session.js` y `src/stores/ui.js` con el estado base.
- [x] T011 Crear `frontend-ionic/src/components/layout/AppTabs.vue` y `src/components/states/StatePanel.vue`.

## Phase 3: User Story 1 - Acceso privado y pantalla inicial (Priority: P1)

**Goal**: Impedir el acceso a pantallas privadas sin sesión y conservar el destino solicitado.

**Independent Test**: Abrir la app sin sesión, intentar una ruta privada y comprobar la redirección al login.

### Tests for User Story 1

- [x] T012 [P] [US1] Crear `frontend-ionic/tests/router/guards.spec.js` con el caso de ruta privada sin sesión.

### Implementation for User Story 1

- [x] T013 [US1] Crear `frontend-ionic/src/pages/LoginPage.vue` como pantalla inicial provisional.
- [x] T014 [US1] Implementar la redirección al login con destino en `frontend-ionic/src/router/guards.js`.
- [x] T015 [US1] Conectar la restauración de sesión con el destino solicitado en `frontend-ionic/src/router/index.js`.


## Phase 4: User Story 2 - Navegación principal por secciones (Priority: P1)

**Goal**: Permitir navegar entre Anuncios, Favoritos, Mensajes y Perfil con una pila coherente.

**Independent Test**: Recorrer las cuatro tabs, abrir una pantalla hija y comprobar el botón atrás.

### Tests for User Story 2

- [x] T016 [P] [US2] Crear `frontend-ionic/tests/router/routes.spec.js` con el mapa de rutas y tabs.

### Implementation for User Story 2

- [x] T017 [US2] Crear `frontend-ionic/src/pages/tabs/AnunciosTabPage.vue` con la pantalla base de Anuncios.
- [x] T018 [US2] Crear `frontend-ionic/src/pages/tabs/FavoritosTabPage.vue` con la pantalla base de Favoritos.
- [x] T019 [US2] Crear `frontend-ionic/src/pages/tabs/MensajesTabPage.vue` con la pantalla base de Mensajes.
- [x] T020 [US2] Crear `frontend-ionic/src/pages/tabs/PerfilTabPage.vue` con la pantalla base de Perfil.
- [x] T021 [US2] Implementar `frontend-ionic/src/components/layout/AppTabs.vue` con `ion-tabs` e `ion-tab-bar`.
- [x] T022 [US2] Implementar el comportamiento del botón atrás y las rutas hijas en `frontend-ionic/src/router/routes.js`.


## Phase 5: User Story 3 - Estados de interfaz comprensibles (Priority: P2)

**Goal**: Distinguir carga, resultados, vacío, error y éxito en toda la app.

**Independent Test**: Provocar carga, vacío y error en una pantalla y comprobar que los estados son distintos.

### Tests for User Story 3

- [x] T023 [P] [US3] Crear `frontend-ionic/tests/components/states.spec.js` para `StatePanel`.

### Implementation for User Story 3

- [x] T024 [US3] Implementar `frontend-ionic/src/components/states/StatePanel.vue` con variantes de carga, vacío y error.
- [x] T025 [US3] Conectar `frontend-ionic/src/stores/ui.js` con toasts y mensajes de error globales.
- [x] T026 [US3] Añadir estados de error de página adicional y fin de listado reutilizables en `frontend-ionic/src/pages/AnunciosListadoPage.vue`.


## Phase 6: User Story 4 - Tema y accesibilidad de la base (Priority: P3)

**Goal**: Permitir tema claro/oscuro y una base accesible para teclado y lector de pantalla.

**Independent Test**: Cambiar el tema, recargar y comprobar la persistencia; recorrer las tabs con teclado.

### Tests for User Story 4

- [x] T027 [P] [US4] Crear `frontend-ionic/tests/components/theme.spec.js` y comprobaciones de accesibilidad.

### Implementation for User Story 4

- [x] T028 [US4] Implementar el selector de tema en `frontend-ionic/src/theme/theme.js` y `variables.css`.
- [x] T029 [US4] Añadir etiquetas, foco visible y textos alternativos en `AppTabs.vue` y `StatePanel.vue` en `frontend-ionic/src/App.vue`.
- [x] T030 [US4] Documentar las decisiones de tema y accesibilidad en `frontend-ionic/README.md`.
- [x] T031 [US4] Añadir soporte de áreas seguras y teclado virtual en `frontend-ionic/src/App.vue` y `frontend-ionic/src/theme/variables.css`.


## Phase 7: Polish & Cross-Cutting Concerns

- [x] T032 Crear `frontend-ionic/src/pages/NotFoundPage.vue` y conectarla al 404.
- [x] T033 Ejecutar `cd frontend-ionic && npm run test:unit` y `npm run build` en `frontend-ionic/package.json`.
- [x] T034 Actualizar `README.md`, `docs/validacion.md` y las notas de la spec 001.

## Dependencies & Execution Order

- **US1**: depende de la estructura y del guard.
- **US2**: depende de US1 para la sesión y del shell de tabs.
- **US3**: puede avanzar en paralelo con US2 una vez creado `App.vue`.
- **US4**: depende de `AppTabs.vue` y de los estilos base.

## Parallel Example

- `frontend-ionic/tests/router/guards.spec.js` y `frontend-ionic/tests/components/states.spec.js` pueden escribirse en paralelo.
- Las páginas de las cuatro tabs pueden crearse en paralelo una vez definido el router.
- `theme.js` y `StatePanel.vue` pueden implementarse en paralelo con las páginas base.

## Implementation Strategy

1. Completar Setup y Foundational.
2. Implementar US1 y US2 para tener una app navegable y privada.
3. Añadir US3 y US4.
4. Ejecutar pruebas, build y validación manual.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
