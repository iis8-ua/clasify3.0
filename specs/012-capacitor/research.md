# Research: Aplicación nativa y cámara

**Feature**: `specs/012-capacitor/spec.md`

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

### Capacitor con Android
- **Decision**: Generar el proyecto Android con Capacitor y ejecutarlo en emulador o dispositivo. iOS
  queda fuera de alcance.
- **Rationale**: Es la vía exigida para el apartado de app nativa y permite usar la cámara.
- **Alternatives considered**: Solo PWA. Se descarta porque no cumple el apartado nativo.

### Plugin de cámara
- **Decision**: Usar `@capacitor/camera` en crear/editar, con selector de archivo como fallback.
- **Rationale**: Integra una API del dispositivo con sentido en el dominio de anuncios.
- **Alternatives considered**: Compartir o geolocalización. Se descartan porque la cámara encaja mejor con la imagen del anuncio.

### Permisos y navegador
- **Decision**: Explicar el uso, gestionar la denegación y ofrecer galería o selector de archivo; en navegador usar el selector.
- **Rationale**: Evita bloquear al usuario y mantiene la app usable en web.
- **Alternatives considered**: Bloquear el formulario si no hay cámara. Se descarta por accesibilidad.

### Proyectos nativos
- **Decision**: No versionar `android/` ni `ios/`; documentar su regeneración con `npx cap add` y `npx cap sync`.
- **Rationale**: Reduce el tamaño de la entrega y permite reconstruirlos.
- **Alternatives considered**: Versionar los proyectos nativos. Se descarta por la indicación de la práctica.

## Conclusiones

- No quedan `[NEEDS CLARIFICATION]`.
- Las decisiones técnicas de esta spec quedan resueltas para pasar a `tasks.md`.
- Los detalles de implementación concretos se reflejan en `plan.md` y `contracts/contracts.md`.
