# Research: Catálogo móvil de anuncios

**Feature**: `specs/003-catalogo-movil/spec.md`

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

### Infinite scroll y pull-to-refresh
- **Decision**: Usar `ion-infinite-scroll` para cargar más y `ion-refresher` para refrescar.
- **Rationale**: Son los patrones móviles nativos de Ionic y cumplen la P5 sin controles de página manuales.
- **Alternatives considered**: Botón “cargar más” o paginación clásica. Se acepta el botón como fallback, pero no como patrón principal.

### Filtros en modal
- **Decision**: Búsqueda con `ion-searchbar` y filtros en `ion-modal` con categoría, estado y orden.
- **Rationale**: Mantiene la pantalla de listado limpia y el teclado virtual controlado.
- **Alternatives considered**: Filtros siempre visibles o action sheet. Se prefiere el modal por claridad.

### Compartir y relacionados
- **Decision**: Compartir con `navigator.share` y fallback a copiar enlace; relacionados y “Más de este vendedor” usando los listados existentes con filtros por categoría y autor.
- **Rationale**: Reutiliza la API existente sin endpoints nuevos.
- **Alternatives considered**: Nuevos endpoints de relacionados. Se descartan porque el backend no los ofrece.

## Conclusiones

- No quedan `[NEEDS CLARIFICATION]`.
- Las decisiones técnicas de esta spec quedan resueltas para pasar a `tasks.md`.
- Los detalles de implementación concretos se reflejan en `plan.md` y `contracts/contracts.md`.
