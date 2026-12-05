# Data Model: Autenticación y sesión

**Feature**: `specs/002-autenticacion-sesion/spec.md`

## User
- **Campos**: `id`, `email`, `nombre`, `biografia`, `fecha_alta`, `valoracion_media`, `num_valoraciones`.
- **Reglas**: el email solo se muestra al propio usuario; no se edita en esta spec.

## Session
- **Campos**: token, usuario, estado (`valid`, `invalid`, `checking`).
- **Reglas**: se restaura con `/auth/yo`; se limpia en logout o `401`.

## Credentials
- **Campos**: email, password.
- **Reglas**: email con formato válido; password obligatoria.

## Registration
- **Campos**: email, nombre, password.
- **Reglas**: nombre no vacío y máximo 100; password mínimo 8.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
