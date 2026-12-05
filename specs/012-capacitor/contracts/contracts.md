# Contracts: Aplicación nativa y cámara

**Feature**: `specs/012-capacitor/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- Se reutilizan `POST /clasify_api/anuncios` y `PATCH /clasify_api/anuncios/:id` con imagen.
- La imagen se envía como `multipart/form-data`, campo `imagen`, JPEG/PNG/WebP, máximo 5 MB.
- Añadir a `FRONTEND_ORIGIN` los orígenes de Capacitor si son necesarios.
- No se añaden endpoints.

## UI

- La cámara se ofrece en crear y editar anuncio.
- Se explica el uso antes de solicitar permiso.
- Si se deniega, se muestra un mensaje y se ofrece galería o archivo.
- En navegador se usa el selector de archivo.
- El resto de la app sigue funcionando en navegador.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
