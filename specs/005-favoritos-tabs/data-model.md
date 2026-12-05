# Data Model: Favoritos y recurso secundario

**Feature**: `specs/005-favoritos-tabs/spec.md`

## Favorito
- **Campos**: usuario, anuncio, fecha de guardado.
- **Reglas**: no se permite sobre un anuncio propio; añadir es idempotente.

## Anuncio guardado
- **Campos**: datos básicos del anuncio y estado actual, incluido vendido.
- **Reglas**: sigue visible aunque esté vendido.

## Pagination
- **Campos**: página, límite, total, páginas.
- **Reglas**: límite 20; el orden es del más reciente al más antiguo.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
