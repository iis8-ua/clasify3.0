# Contracts: Perfil propio

**Feature**: `specs/006-perfil/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- `GET /clasify_api/usuarios/me`.
- `PATCH /clasify_api/usuarios/me` con `nombre`, `biografia`, `password`, `password_actual`.
- `GET /clasify_api/usuarios/me/anuncios?pagina=1&limite=20`.
- Errores: `400`, `401`, `403`, `404`.

## UI

- La tab Perfil exige sesión.
- Muestra nombre, email, biografía, fecha y resumen de valoraciones.
- Edición de nombre/biografía y cambio de contraseña con errores por campo.
- Mis anuncios con paginación móvil, refresco y estado vacío con acción de crear.
- Acceso a perfil público propio, notificaciones, tema y logout.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
