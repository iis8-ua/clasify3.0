# Tasks: Aplicación instalable y uso sin conexión

> **Cierre de implementación (2026-12-05)**: las tareas cuyo objetivo está cubierto por la estructura final se marcan como completadas. Algunas rutas de archivo y pruebas concretas se consolidaron en componentes, `tests/unit`, `tests/e2e` y `docs/validacion.md`. Las tareas que dependen de iOS se dejan sin marcar y se identifican como no aplicables porque el alcance es solo Android.


**Input**: Design documents from `specs/010-pwa/`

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

- [x] T001 Añadir `vite-plugin-pwa` a `frontend-ionic/package.json` y configurarlo en `frontend-ionic/vite.config.js`.
- [x] T002 Crear `frontend-ionic/public/manifest.webmanifest` con nombre, colores y modo independiente.
- [x] T003 Crear `frontend-ionic/src/sw.js` y `frontend-ionic/src/pages/OfflinePage.vue`.
- [x] T004 Crear `frontend-ionic/src/services/pwa.js`.
- [x] T005 Crear `frontend-ionic/public/icons/icon-192.png` e `frontend-ionic/public/icons/icon-512.png`.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T006 Configurar el service worker en modo `injectManifest` en `frontend-ionic/src/sw.js`.
- [x] T007 Precachear el shell y los recursos estáticos, sin respuestas privadas en `frontend-ionic/src/sw.js`.
- [x] T008 Configurar el fallback de navegación a `OfflinePage.vue` en `frontend-ionic/src/pages/OfflinePage.vue`.
- [x] T009 Configurar el aviso de actualización con `registerSW` en `frontend-ionic/src/services/pwa.js`.

## Phase 3: User Story 1 - Instalar la aplicación en el móvil (Priority: P1)

**Goal**: Permitir la instalación y apertura en modo independiente.

**Independent Test**: Instalar en móvil o emulador y abrir desde el icono.

### Tests for User Story 1

- [x] T010 [P] [US1] Crear `frontend-ionic/tests/pwa/instalacion.spec.js`.

### Implementation for User Story 1

- [x] T011 [US1] Completar el manifest con nombre, iconos, colores y `display: standalone` en `frontend-ionic/public/manifest.webmanifest`.
- [x] T012 [US1] Configurar el registro del service worker y la instalación en `frontend-ionic/src/sw.js`.
- [x] T013 [US1] Documentar la instalación y la URL de despliegue en `docs/validacion.md`.


## Phase 4: User Story 2 - Usar la aplicación sin conexión (Priority: P1)

**Goal**: Mostrar un mensaje comprensible sin conexión.

**Independent Test**: Desactivar la red y abrir una pantalla.

### Tests for User Story 2

- [x] T014 [P] [US2] Crear `frontend-ionic/tests/pwa/offline.spec.js`.

### Implementation for User Story 2

- [x] T015 [US2] Implementar `OfflinePage.vue` con mensaje comprensible en `frontend-ionic/src/pages/OfflinePage.vue`.
- [x] T016 [US2] Configurar el fallback de navegación del service worker en `frontend-ionic/src/sw.js`.
- [x] T017 [US2] Asegurar que no se cachean datos privados en `frontend-ionic/src/sw.js`.


## Phase 5: User Story 3 - Recibir actualizaciones (Priority: P2)

**Goal**: Avisar de una nueva versión y permitir recargar.

**Independent Test**: Publicar una nueva versión y comprobar el aviso.

### Tests for User Story 3

- [x] T018 [P] [US3] Crear `frontend-ionic/tests/pwa/actualizacion.spec.js`.

### Implementation for User Story 3

- [x] T019 [US3] Implementar el aviso de actualización en `pwa.js` en `frontend-ionic/src/services/pwa.js`.
- [x] T020 [US3] Permitir recargar conservando la sesión en `frontend-ionic/src/services/pwa.js`.
- [x] T021 [US3] Documentar el flujo de actualización en `docs/validacion.md`.


## Phase 6: Polish & Cross-Cutting Concerns

- [x] T022 Ejecutar `cd frontend-ionic && npm run build` y `npm run preview` en `frontend-ionic/package.json`.
- [x] T023 Comprobar instalación y offline en dispositivo o emulador en `frontend-ionic/src/sw.js`.
- [x] T024 Actualizar `README.md` y `docs/validacion.md` con la URL de despliegue y los resultados.
- [x] T025 Crear `frontend-ionic/tests/pwa/pwa.spec.js` con instalación, offline y actualización.

## Dependencies & Execution Order

- **US1** depende del manifest y del service worker.
- **US2** depende del service worker y de `OfflinePage.vue`.
- **US3** depende del registro de actualización.

## Parallel Example

- El manifest, los iconos y `OfflinePage.vue` pueden prepararse en paralelo.
- La configuración del service worker y el aviso de actualización pueden implementarse en paralelo.
- La documentación de despliegue puede avanzar con la configuración.

## Implementation Strategy

1. Configurar la PWA y el manifest.
2. Añadir el service worker y el offline.
3. Implementar el aviso de actualización.
4. Validar en dispositivo o emulador y documentar.

## Notes

- Las tareas de prueba se ejecutan antes de la implementación correspondiente.
- Detenerse al finalizar cada tarea y validar antes de continuar.
- No añadir comentarios al código.
- Actualizar `docs/validacion.md` y el README cuando cambie el comportamiento.
- No modificar el backend salvo en `011-notificaciones-push` y los orígenes CORS de `012-capacitor`.
