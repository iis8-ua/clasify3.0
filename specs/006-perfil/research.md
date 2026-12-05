# Research: Perfil propio

**Feature**: `specs/006-perfil/spec.md`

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

### Perfil como tab
- **Decision**: Integrar el perfil propio como cuarta tab.
- **Rationale**: Agrupa identidad, preferencias y logout en un lugar coherente.
- **Alternatives considered**: Acceso solo desde cabecera. Se descarta por la estructura de tabs elegida.

### Edición y contraseña
- **Decision**: Formularios Ionic con validación local y errores por campo; la contraseña actual se solicita para cambiarla.
- **Rationale**: Coincide con el contrato existente y evita duplicar reglas.
- **Alternatives considered**: Edición inline sin formulario. Se descarta por accesibilidad y claridad.

### Mis anuncios
- **Decision**: Reutilizar el listado paginado de anuncios propios con el patrón móvil de 003.
- **Rationale**: Mantiene coherencia y reutiliza stores/componentes.
- **Alternatives considered**: Lista propia con otra paginación. Se descarta para no duplicar lógica.

## Conclusiones

- No quedan `[NEEDS CLARIFICATION]`.
- Las decisiones técnicas de esta spec quedan resueltas para pasar a `tasks.md`.
- Los detalles de implementación concretos se reflejan en `plan.md` y `contracts/contracts.md`.
