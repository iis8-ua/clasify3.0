# Research: Perfil público

**Feature**: `specs/008-perfil-publico/spec.md`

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

### Pantalla privada de perfil público
- **Decision**: Mantener el perfil público como pantalla privada dentro de la app, accesible desde detalle, mensajería y valoraciones.
- **Rationale**: La app es privada y el usuario debe estar autenticado para ver reputación y anuncios.
- **Alternatives considered**: Perfil público sin sesión. Se descarta por la decisión de app privada.

### Listas de anuncios y valoraciones
- **Decision**: Reutilizar `usePaginacionMovil` y los componentes de tarjeta y valoración.
- **Rationale**: Evita duplicar lógica y mantiene la coherencia visual.
- **Alternatives considered**: Listas específicas sin paginación. Se descarta por el volumen de datos.

### Acciones de contacto y valoración
- **Decision**: Enlazar a las pantallas de 007 y 009 en lugar de duplicar formularios.
- **Rationale**: Mantiene una única implementación de cada acción.
- **Alternatives considered**: Formularios embebidos. Se descarta por complejidad y accesibilidad.

## Conclusiones

- No quedan `[NEEDS CLARIFICATION]`.
- Las decisiones técnicas de esta spec quedan resueltas para pasar a `tasks.md`.
- Los detalles de implementación concretos se reflejan en `plan.md` y `contracts/contracts.md`.
