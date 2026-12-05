# Contracts: Valoraciones

**Feature**: `specs/009-valoraciones/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- `GET /clasify_api/usuarios/me/valoraciones`.
- `GET /clasify_api/usuarios/:id/valoraciones?pagina=1&limite=20`.
- `PUT /clasify_api/usuarios/:id/valoracion` con `{ puntuacion, comentario }`.
- `DELETE /clasify_api/usuarios/:id/valoracion`.
- Errores: `400`, `401`, `403`, `404`.

## UI

- El formulario aparece en el perfil público de otro usuario.
- Se puede crear o actualizar la valoración existente.
- Eliminar pide confirmación.
- El perfil propio muestra recibidas y escritas; el público, solo recibidas.
- Las listas usan paginación móvil y enlazan al perfil del autor.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
