# Research: Gestión de anuncios

**Feature**: `specs/004-gestion-anuncios/spec.md`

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

### Formulario y `FormData`
- **Decision**: Usar `FormData` cuando hay imagen y JSON cuando no la hay; en edición enviar solo campos modificados.
- **Rationale**: Respeta el contrato existente y evita enviar datos innecesarios.
- **Alternatives considered**: Enviar siempre `FormData` o siempre JSON. Se descartan por el contrato del backend.

### Cámara y selector de archivo
- **Decision**: `CampoImagen` ofrece cámara cuando está disponible (012) y selector de archivo como fallback.
- **Rationale**: Mantiene la creación/edición usable en navegador y en app nativa.
- **Alternatives considered**: Solo cámara o solo archivo. Se descartan porque rompen uno de los entornos.

### Confirmaciones y actualización
- **Decision**: `IonAlert` para borrar y cambiar a vendido; `IonToast` para éxito; actualizar store y listado.
- **Rationale**: Cumple la UX móvil y evita recargas manuales.
- **Alternatives considered**: Diálogos del navegador. Se descartan por aspecto no móvil.

## Conclusiones

- No quedan `[NEEDS CLARIFICATION]`.
- Las decisiones técnicas de esta spec quedan resueltas para pasar a `tasks.md`.
- Los detalles de implementación concretos se reflejan en `plan.md` y `contracts/contracts.md`.
