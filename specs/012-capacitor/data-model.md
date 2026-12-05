# Data Model: Aplicación nativa y cámara

**Feature**: `specs/012-capacitor/spec.md`

## ImagenAnuncio
- **Campos**: fichero JPEG/PNG/WebP, máximo 5 MB.
- **Reglas**: se usa en crear/editar; puede venir de cámara o archivo.

## PermisoCamara
- **Campos**: no solicitado, concedido, denegado.
- **Reglas**: si se deniega, se ofrece galería o selector.

## ProyectoNativo
- **Campos**: plataforma Android/iOS, configuración de Capacitor.
- **Reglas**: se regenera desde el código fuente y no se incluye en el zip.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
