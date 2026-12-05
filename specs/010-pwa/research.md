# Research: Aplicación instalable y uso sin conexión

**Feature**: `specs/010-pwa/spec.md`

## Decisiones compartidas

### Ionic Vue + Vue 3 + Vite + Pinia + Ionic Router
- **Decision**: Usar Ionic Vue como base del frontend móvil, con Vue 3, Vite, Pinia e Ionic Router.
- **Rationale**: Es la tecnología obligatoria de la P5 y permite reutilizar la lógica de servicios y stores de la P4.
- **Alternatives considered**: Vue con PrimeVue (P4) o React. Se descartan porque la práctica exige Ionic y una app móvil.

### JavaScript
- **Decision**: Implementar en JavaScript ES2022.
- **Rationale**: El frontend de la P4 ya está en JavaScript y se reduce el coste de migración.
- **Alternatives considered**: TypeScript. Se pospone salvo que el plan lo apruebe.

### Persistencia de sesión y tema en `localStorage`
- **Decision**: Guardar la sesión y la preferencia de tema en `localStorage`, con limpieza al cerrar sesión.
- **Rationale**: Permite recuperar la sesión al reabrir la app y es compatible con la PWA y el WebView de Capacitor.
- **Alternatives considered**: `sessionStorage` (pierde la sesión al cerrar), almacenamiento nativo de Capacitor (requiere un adaptador adicional).

### Capa HTTP con `fetch`
- **Decision**: Mantener un wrapper de `fetch` en `services/http.js`.
- **Rationale**: Reutiliza la capa de la P4, centraliza cabeceras y normaliza errores.
- **Alternatives considered**: Axios. Se descarta para no añadir una dependencia innecesaria.

### Pruebas
- **Decision**: Vitest para servicios, stores y componentes; Playwright opcional para E2E; validación manual en dispositivo o emulador.
- **Rationale**: La plantilla de Ionic incluye estas herramientas y la P5 exige comprobar en móvil.
- **Alternatives considered**: Solo pruebas manuales o solo unitarias. Se descartan porque no cubren la integración real.

## Decisiones específicas

### `vite-plugin-pwa` con `injectManifest`
- **Decision**: Usar `vite-plugin-pwa` en modo `injectManifest` y un service worker propio.
- **Rationale**: Permite añadir después el manejador de push de 011 sin rehacer la PWA.
- **Alternatives considered**: `generateSW` automático. Se descarta porque limita el push personalizado.

### Caché sin datos privados
- **Decision**: Precachear solo el shell y los recursos estáticos; excluir respuestas privadas y tokens.
- **Rationale**: Evita filtraciones tras el logout y cumple la constitución.
- **Alternatives considered**: Cachear respuestas del catálogo. Se descarta por privacidad y consistencia.

### Offline y actualización
- **Decision**: Fallback a una pantalla de sin conexión y aviso de actualización con `registerSW`.
- **Rationale**: Da un mensaje comprensible y permite actualizar sin quedar atrapado.
- **Alternatives considered**: Error del navegador o actualización silenciosa. Se descartan por UX.

## Conclusiones

- No quedan `[NEEDS CLARIFICATION]`.
- Las decisiones técnicas de esta spec quedan resueltas para pasar a `tasks.md`.
- Los detalles de implementación concretos se reflejan en `plan.md` y `contracts/contracts.md`.
