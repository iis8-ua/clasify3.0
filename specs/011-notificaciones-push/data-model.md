# Data Model: Notificaciones push

**Feature**: `specs/011-notificaciones-push/spec.md`

## SuscripcionPush
- **Campos**: `id`, `id_usuario`, `endpoint`, `p256dh`, `auth`, `creado_en`, `actualizado_en`.
- **Reglas**: única por endpoint; se elimina al cerrar sesión.

## Notificacion
- **Campos**: título, cuerpo, datos del evento, URL de destino.
- **Reglas**: sin información privada innecesaria.

## EventoPush
- **Campos**: tipo (`favorito`, `mensaje`, `valoracion`), actor, destinatario, referencia.
- **Reglas**: el actor no se notifica a sí mismo.

## Destinatario
- **Campos**: usuario con suscripción activa.
- **Reglas**: sin suscripción no se envía.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
