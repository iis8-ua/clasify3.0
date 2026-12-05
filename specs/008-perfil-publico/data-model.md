# Data Model: Perfil público

**Feature**: `specs/008-perfil-publico/spec.md`

## PerfilPublico
- **Campos**: `id`, `nombre`, `biografia`, `fecha_alta`, `valoracion_media`, `num_valoraciones`.
- **Reglas**: sin email ni datos privados.

## Anuncio publicado
- **Campos**: datos básicos, incluido estado vendido.
- **Reglas**: paginación 20; abre el detalle.

## Valoracion recibida
- **Campos**: puntuación, comentario, autor, fecha.
- **Reglas**: solo lectura desde este perfil.

## Resumen
- **Campos**: media y número de valoraciones.
- **Reglas**: se muestra en la cabecera.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
