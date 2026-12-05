# Data Model: Mensajería

**Feature**: `specs/007-mensajeria/spec.md`

## Conversacion
- **Campos**: `id`, anuncio, participantes, último mensaje, no leídos.
- **Reglas**: solo participantes pueden leer y escribir.

## Mensaje
- **Campos**: `id`, autor, contenido, fecha.
- **Reglas**: texto de hasta 1000 caracteres.

## Participante
- **Campos**: usuario comprador o vendedor.
- **Reglas**: enlace a perfil público.

## Anuncio asociado
- **Campos**: datos básicos del anuncio.
- **Reglas**: puede dejar de existir; la conversación se conserva.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
