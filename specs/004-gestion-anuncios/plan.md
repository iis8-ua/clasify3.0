# Implementation Plan: Gestión de anuncios

**Branch**: `main` | **Date**: 2026-12-05 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/004-gestion-anuncios/spec.md`

## Summary

Implementar creación, edición, cancelación, eliminación y cambio de estado de anuncios con imagen, validaciones y confirmaciones.

## Technical Context

**Language/Version**: JavaScript ES2022; Vue 3.5.x; Ionic Vue 9.x; Vite 8.x; Pinia 4.x; Ionic Router 9.x; Node.js >=20.6.0 en backend. Las versiones exactas se fijan en `package.json` al crear `frontend-ionic`.

**Primary Dependencies**: Ionic Vue, Vue, Pinia, Ionic Router, Vite, `fetch` nativo. En 010 se añade `vite-plugin-pwa`; en 011, `web-push` en el backend; en 012, Capacitor y `@capacitor/camera`. Pruebas con Vitest y, opcionalmente, Playwright.

**Storage**: MySQL existente mediante el backend. En el cliente se usa `localStorage` para la sesión y el tema; en 011 se añade una tabla de suscripciones push en MySQL.

**Testing**: Vitest para servicios, stores y componentes; Playwright opcional para extremo a extremo; validación manual en dispositivo o emulador.

**Target Platform**: Web móvil y PWA; Android mediante Capacitor en 012; iOS fuera de alcance; navegadores modernos.

**Project Type**: Aplicación móvil Ionic Vue sobre un backend REST existente.

**Performance Goals**: Interacciones percibidas por debajo de 1 segundo en red local; listas de 20 elementos; sin bloqueos de interfaz.

**Constraints**: No modificar el backend salvo en 011 y los orígenes CORS de 012. Respetar los contratos existentes, no añadir comentarios al código, mantener accesibilidad y no mezclar bibliotecas de componentes.

**Scale/Scope**: 4 tabs, 23 historias, 2 usuarios de prueba y 24 anuncios. Formularios, imagen, cámara, PATCH parcial, alertas y actualización.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Notes |
|---|---|---|
| I. Simplicidad | PASS | Se reutilizan servicios y stores de la P4; no se añaden capas innecesarias. |
| II. Arquitectura | PASS | `pages/`, `components/`, `stores/`, `services/` y `router/`; backend sin cambios salvo 011 y CORS. |
| III. Código limpio | PASS | Código nuevo o modificado sin comentarios. |
| IV. Consistencia | PASS | Nombres y contratos del backend; componentes Ionic coherentes. |
| V. Seguridad | PASS | Autorización en backend; token en el almacenamiento aprobado; secretos en variables de entorno. |
| VI. UX y accesibilidad | PASS | Tabs, estados, teclado virtual, alerts/toasts y accesibilidad. |
| VII. Spec-driven | PASS | Plan derivado de `spec.md` y de `docs/`. |
| VIII. Calidad | PASS | Vitest/Playwright opcional y validación manual en dispositivo o emulador. |
| Tecnología | PASS | Ionic Vue, Vue, Pinia e Ionic Router; backend existente. |



## Project Structure

### Documentation (this feature)

```text
specs/004-gestion-anuncios/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── contracts.md
└── spec.md
```

### Source Code (repository root)

```text
frontend-ionic/
  src/
    main.js
    App.vue
    router/
    pages/
    components/
    stores/
    services/
    theme/
    composables/
  public/
  tests/
  .env.example
  package.json
  vite.config.js
  capacitor.config.ts        # solo 012
backend/                      # solo 011 o CORS de 012
  src/
  tests/
```

**Files for this feature**:

- `frontend-ionic/src/pages/AnuncioCrearPage.vue`
- `frontend-ionic/src/pages/AnuncioEditarPage.vue`
- `frontend-ionic/src/components/anuncios/AnuncioForm.vue`
- `frontend-ionic/src/components/anuncios/CampoImagen.vue`
- `frontend-ionic/src/components/anuncios/AccionesAnuncio.vue`
- `frontend-ionic/src/stores/anuncios.js`
- `frontend-ionic/src/services/anunciosService.js`
- `frontend-ionic/src/composables/useCambiosSinGuardar.js`
- `frontend-ionic/tests/gestion/anuncioForm.spec.js`
- `frontend-ionic/tests/gestion/cancelarEdicion.spec.js`
- `frontend-ionic/tests/gestion/confirmaciones.spec.js`
- `frontend-ionic/tests/gestion/anunciosService.spec.js`

**Structure Decision**: Se trabaja en `frontend-ionic/` con la separación de la P5. Se reutilizan servicios y stores de `frontend-vue/` cuando su lógica sigue siendo válida. El backend no se modifica salvo en 011 y en los orígenes CORS de 012.

## Complexity Tracking

Sin violaciones. La cámara se integra en 012; aquí se prepara el punto de extensión y el fallback de archivo.
