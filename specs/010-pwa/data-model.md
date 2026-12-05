# Data Model: Aplicación instalable y uso sin conexión

**Feature**: `specs/010-pwa/spec.md`

## Instalacion
- **Campos**: instalada/no instalada, plataforma.
- **Reglas**: si no se instala, la app sigue funcionando en navegador.

## VersionApp
- **Campos**: versión actual, actualización disponible.
- **Reglas**: el aviso permite recargar y conservar la sesión.

## EstadoConexion
- **Campos**: en línea/sin conexión.
- **Reglas**: sin conexión se muestra un mensaje, no un error técnico.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
