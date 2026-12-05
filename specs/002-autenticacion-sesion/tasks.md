# Tasks: Autenticación y sesión

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/002-autenticacion-sesion/`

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

- [x] T001 Crear `frontend-ionic/src/pages/LoginPage.vue`, `RegistroPage.vue` y `src/components/auth/`.
- [x] T002 Crear `frontend-ionic/src/services/authService.js` y `frontend-ionic/src/stores/session.js`.
- [x] T003 Añadir las rutas públicas `/login` y `/registro` en `frontend-ionic/src/router/routes.js`.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T004 Implementar `authService` con registro, login y recuperación del usuario actual en `frontend-ionic/src/services/authService.js`.
- [x] T005 Implementar `session` con token, usuario, estado de comprobación y limpieza en `frontend-ionic/src/stores/session.js`.
- [x] T006 Conectar el guard de `frontend-ionic/src/router/guards.js` con la sesión y el destino solicitado.
- [x] T007 Configurar la restauración de sesión al arrancar en `frontend-ionic/src/main.js` o en el router.

## Phase 3: User Story 1 - Registro de una cuenta (Priority: P1)

**Goal**: Crear una cuenta y dejar la sesión iniciada.

**Independent Test**: Abrir el registro, crear una cuenta válida y comprobar el acceso al listado.

### Tests for User Story 1

- [x] T008 [P] [US1] Crear `frontend-ionic/tests/auth/registro.spec.js` con casos válido, duplicado e inválido.

### Implementation for User Story 1

- [x] T009 [US1] Implementar `frontend-ionic/src/components/auth/RegistroForm.vue` con email, nombre y contraseña.
- [x] T010 [US1] Implementar `frontend-ionic/src/pages/RegistroPage.vue` y la acción de registro en el store.
- [x] T011 [US1] Conectar el enlace de registro desde `frontend-ionic/src/pages/LoginPage.vue` y el redirect tras el alta.


## Phase 4: User Story 2 - Inicio de sesión (Priority: P1)

**Goal**: Permitir el acceso con email y contraseña.

**Independent Test**: Entrar con credenciales válidas e incorrectas y comprobar el comportamiento.

### Tests for User Story 2

- [x] T012 [P] [US2] Crear `frontend-ionic/tests/auth/login.spec.js` con acceso válido e inválido.
- [x] T013 [P] [US2] Crear `frontend-ionic/tests/auth/authService.spec.js` con las llamadas de autenticación.

### Implementation for User Story 2

- [x] T014 [US2] Implementar `frontend-ionic/src/components/auth/LoginForm.vue` con validación y errores.
- [x] T015 [US2] Implementar `frontend-ionic/src/pages/LoginPage.vue` con carga y mensaje general de credenciales.
- [x] T016 [US2] Conectar el login con `authService` y el redirect al destino solicitado en `frontend-ionic/src/services/authService.js`.


## Phase 5: User Story 3 - Recuperación de la sesión (Priority: P1)

**Goal**: Restaurar la sesión al reabrir la aplicación y limpiarla si no es válida.

**Independent Test**: Reabrir con una sesión válida y con una sesión caducada.

### Tests for User Story 3

- [x] T017 [P] [US3] Crear `frontend-ionic/tests/auth/sessionStore.spec.js` con restauración y `401`.
- [x] T018 [P] [US3] Crear `frontend-ionic/tests/auth/guards.spec.js` con la restauración y la redirección.

### Implementation for User Story 3

- [x] T019 [US3] Implementar la restauración con `/auth/yo` en `frontend-ionic/src/stores/session.js`.
- [x] T020 [US3] Añadir el estado de comprobación y la limpieza ante `401` en el guard y el store en `frontend-ionic/src/stores/session.js`.
- [x] T021 [US3] Persistir y limpiar el token en `localStorage` desde `frontend-ionic/src/stores/session.js`.
- [x] T022 [US3] Revisar que la sesión no aparece en URLs, logs ni mensajes en `frontend-ionic/src/stores/session.js` y `frontend-ionic/src/services/http.js`.


## Phase 6: User Story 4 - Cierre de sesión y privacidad (Priority: P1)

**Goal**: Cerrar sesión, limpiar datos privados y no volver atrás.

**Independent Test**: Cerrar sesión desde una pantalla privada y comprobar el login y el botón atrás.

### Tests for User Story 4

- [x] T023 [P] [US4] Crear `frontend-ionic/tests/auth/logout.spec.js` con limpieza y pila.

### Implementation for User Story 4

- [x] T024 [US4] Implementar `logout` en `frontend-ionic/src/stores/session.js` con limpieza de token y usuario.
- [x] T025 [US4] Limpiar los stores privados y navegar al login como raíz en `frontend-ionic/src/router/index.js`.
- [x] T026 [US4] Conectar el cierre de sesión con la limpieza de la suscripción push cuando exista en `frontend-ionic/src/stores/session.js`.


## Phase 7: Polish & Cross-Cutting Concerns

- [x] T027 Revisar accesibilidad de los formularios de login y registro en `frontend-ionic/src/pages/LoginPage.vue`.
- [x] T028 Ejecutar `cd frontend-ionic && npm run test:unit` y `npm run build` en `frontend-ionic/package.json`.
- [x] T029 Actualizar `README.md` y `docs/validacion.md` con los resultados de autenticación.

## Dependencies & Execution Order

- **US1** y **US2** dependen del setup y de `authService`.
- **US3** depende de US2 para definir el formato de sesión.
- **US4** depende de US3 para limpiar la sesión correctamente.

## Parallel Example

- Las pruebas de registro y login pueden escribirse en paralelo.
- `LoginForm.vue` y `RegistroForm.vue` pueden implementarse en paralelo.
- La restauración de sesión y el logout pueden probarse en paralelo una vez definido el store.

## Implementation Strategy

1. Implementar la base de autenticación y sesión.
2. Completar registro y login.
3. Añadir restauración y logout.
4. Validar formularios, sesión y build.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
