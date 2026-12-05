# Research: Notificaciones push

**Feature**: `specs/011-notificaciones-push/spec.md`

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

### Web Push con VAPID
- **Decision**: Usar Web Push estándar con claves VAPID; la clave privada queda en el backend y la pública en el frontend.
- **Rationale**: Es un estándar abierto y no requiere un servicio externo.
- **Alternatives considered**: OneSignal u otro servicio externo. Se descarta para no añadir dependencia externa.

### Suscripciones en MySQL
- **Decision**: Añadir una tabla `suscripciones_push` con usuario, endpoint y claves de suscripción; endpoints `POST` y `DELETE` en `/usuarios/me/push-suscripciones`.
- **Rationale**: Permite asociar dispositivos a usuarios y limpiar al cerrar sesión.
- **Alternatives considered**: Guardar solo en el cliente. Se descarta porque el envío debe originarse en el backend.

### Eventos y envío
- **Decision**: Enviar push en nuevo favorito, nuevo mensaje y nueva valoración; excluir al actor y a usuarios sin suscripción.
- **Rationale**: Cumple los tres eventos definidos en la spec y evita notificaciones propias.
- **Alternatives considered**: Solo mensajes. Se descarta porque la spec define los tres eventos.

### Service worker de push
- **Decision**: Extender el service worker de 010 con `push` y `notificationclick`.
- **Rationale**: Reutiliza la PWA y evita duplicar el ciclo de vida del service worker.
- **Alternatives considered**: Un service worker separado. Se descarta por complejidad.

## Conclusiones

- No quedan `[NEEDS CLARIFICATION]`.
- Las decisiones técnicas de esta spec quedan resueltas para pasar a `tasks.md`.
- Los detalles de implementación concretos se reflejan en `plan.md` y `contracts/contracts.md`.
