# Data Model: Perfil propio

**Feature**: `specs/006-perfil/spec.md`

## Perfil
- **Campos**: `id`, `email`, `nombre`, `biografia`, `fecha_alta`, `valoracion_media`, `num_valoraciones`.
- **Reglas**: email solo propio y no editable; nombre y biografía editables.

## Credenciales de cambio
- **Campos**: `password_actual`, `password`.
- **Reglas**: nueva contraseña mínimo 8; contraseña actual incorrecta no cierra sesión.

## Anuncio propio
- **Campos**: datos básicos del anuncio, incluido estado vendido.
- **Reglas**: paginación 20; permite abrir el detalle.

## Preferencias
- **Campos**: tema y acceso a notificaciones.
- **Reglas**: el tema se conserva; las notificaciones se configuran en 011.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
