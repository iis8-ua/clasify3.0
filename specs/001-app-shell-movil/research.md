# Research: App shell móvil de Clasify

**Feature**: `specs/001-app-shell-movil/spec.md`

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

### Shell de tabs con pila por sección
- **Decision**: Usar `ion-tabs` con cuatro tabs y una pila de rutas por sección; las pantallas hijas se abren encima de la pila activa.
- **Rationale**: Es el patrón móvil coherente con la P5 y permite conservar el estado de cada sección.
- **Alternatives considered**: Menú lateral único o navegación plana. Se descartan porque el equipo eligió tabs inferiores.

### Tema con variables de Ionic
- **Decision**: Usar variables CSS de Ionic y `prefers-color-scheme` para claro/oscuro, con preferencia en `localStorage`.
- **Rationale**: Evita una biblioteca de temas adicional y mantiene coherencia con los componentes Ionic.
- **Alternatives considered**: PrimeVue o una solución de tema propia. Se descartan para no mezclar bibliotecas.

### Guard de sesión y redirección
- **Decision**: Un guard comprueba la sesión y redirige a `/login` conservando el destino; el login real se completa en 002.
- **Rationale**: La app es privada y la navegación debe impedir el acceso sin sesión desde el primer momento.
- **Alternatives considered**: Dejar las rutas públicas y proteger solo acciones. Se descarta por la decisión de app privada.

## Conclusiones

- No quedan `[NEEDS CLARIFICATION]`.
- Las decisiones técnicas de esta spec quedan resueltas para pasar a `tasks.md`.
- Los detalles de implementación concretos se reflejan en `plan.md` y `contracts/contracts.md`.
