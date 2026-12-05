# Data Model: Gestión de anuncios

**Feature**: `specs/004-gestion-anuncios/spec.md`

## Anuncio
- **Campos**: `titulo`, `descripcion`, `precio`, `categoria`, `imagen`, `estado`.
- **Reglas**: título máximo 150; descripción máximo 5000; precio no negativo, máximo 99999999.99 y 2 decimales; categoría obligatoria.

## Imagen
- **Campos**: fichero JPEG/PNG/WebP, máximo 5 MB.
- **Reglas**: opcional; en edición se sustituye, no se elimina sin nueva.

## Estado
- **Campos**: `disponible` o `vendido`.
- **Reglas**: solo el autor; confirmación al pasar a vendido.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
