# Data Model: App shell móvil de Clasify

**Feature**: `specs/001-app-shell-movil/spec.md`

## Session
- **Campos**: identidad del usuario, estado válido/inválido, origen de la restauración.
- **Relaciones**: se consume desde el guard y la cabecera.
- **Reglas**: sin sesión válida no se accede a tabs privadas.

## NavigationState
- **Campos**: tab activa, historial de pantallas, destino solicitado.
- **Relaciones**: cada tab mantiene su propio historial.
- **Reglas**: el logout limpia el historial; el atrás respeta la pila.

## ThemePreference
- **Campos**: `light`, `dark` o `system`.
- **Reglas**: se conserva en `localStorage` y se aplica al arrancar.

## UiState
- **Campos**: estado (`loading`, `results`, `empty`, `error`, `success`), mensaje y campo.
- **Reglas**: los estados de carga, vacío, error y éxito son distinguibles.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
