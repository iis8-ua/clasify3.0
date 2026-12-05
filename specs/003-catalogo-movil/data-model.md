# Data Model: Catálogo móvil de anuncios

**Feature**: `specs/003-catalogo-movil/spec.md`

## Anuncio
- **Campos**: `id`, `titulo`, `descripcion`, `precio`, `estado`, `imagen`, `fecha_creacion`, `id_categoria`, `id_autor`, autor y categoría en el detalle.
- **Reglas**: precio decimal; estado `disponible` o `vendido`; imagen opcional.

## Categoria
- **Campos**: `id`, `nombre`.
- **Reglas**: se obtiene del catálogo real.

## Filters
- **Campos**: `texto`, `categoria`, `estado`, `orden`.
- **Reglas**: texto máximo 150; estado `disponible`, `vendido` o `todos`; orden entre los cuatro valores admitidos.

## Pagination
- **Campos**: `pagina`, `limite`, `total`, `paginas`.
- **Reglas**: límite fijo 20; página >= 1.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
