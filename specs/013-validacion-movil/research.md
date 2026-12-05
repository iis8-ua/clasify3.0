# Research: Validación móvil y evidencias

**Feature**: `specs/013-validacion-movil/spec.md`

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

### Validación manual y automatizada
- **Decision**: Combinar Vitest para unitarias/componentes, Playwright opcional para E2E y validación manual en dispositivo o emulador.
- **Rationale**: Cubre la lógica y la experiencia móvil real, que no se puede validar solo en escritorio.
- **Alternatives considered**: Solo manual o solo automatizada. Se descartan por cobertura incompleta.

### Recorrido completo y vídeos
- **Decision**: Ejecutar el recorrido completo contra el backend real en dispositivo o emulador y grabar vídeo; grabar también PWA, push y Capacitor.
- **Rationale**: Es una exigencia explícita de la P5 y permite repetir la comprobación.
- **Alternatives considered**: Capturas estáticas o modo responsive de escritorio. Se descartan porque no demuestran la app móvil.

### Registro de evidencias
- **Decision**: Documentar en `docs/validacion-p5.md` pasos, datos, resultados esperados y obtenidos, entorno, dispositivo y comandos.
- **Rationale**: Permite repetir y auditar la validación.
- **Alternatives considered**: Resultados solo en el README. Se descarta por falta de detalle.

### Pruebas del backend
- **Decision**: Ejecutar `cd backend && npm test` si se modifica el backend, especialmente en 011.
- **Rationale**: Evita regresiones en el contrato compartido.
- **Alternatives considered**: No ejecutar pruebas del backend. Se descarta por la constitución.

## Conclusiones

- No quedan `[NEEDS CLARIFICATION]`.
- Las decisiones técnicas de esta spec quedan resueltas para pasar a `tasks.md`.
- Los detalles de implementación concretos se reflejan en `plan.md` y `contracts/contracts.md`.
