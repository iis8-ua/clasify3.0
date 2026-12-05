# Data Model: Valoraciones

**Feature**: `specs/009-valoraciones/spec.md`

## Valoracion
- **Campos**: `id`, autor, destinatario, puntuación, comentario, fecha.
- **Reglas**: puntuación 1-5; comentario máximo 500; una activa por par usuario-destinatario.

## Puntuacion
- **Campos**: entero 1-5.
- **Reglas**: obligatoria.

## Comentario
- **Campos**: texto opcional.
- **Reglas**: máximo 500 caracteres.

## Resumen
- **Campos**: media y número de valoraciones.
- **Reglas**: se actualiza tras crear, editar o eliminar.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
