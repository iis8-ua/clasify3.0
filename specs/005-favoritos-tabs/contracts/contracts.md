# Contracts: Favoritos y recurso secundario

**Feature**: `specs/005-favoritos-tabs/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- `POST /clasify_api/anuncios/:id/favorito` → `201` o `200`.
- `DELETE /clasify_api/anuncios/:id/favorito` → `204`.
- `GET /clasify_api/usuarios/me/favoritos?pagina=1&limite=20`.
- Errores: `400` al guardar un anuncio propio, `401`, `403`, `404`.

## UI

- La tab Favoritos exige sesión.
- El botón de favorito aparece en el detalle de anuncios ajenos y refleja `es_favorito`.
- La lista muestra anuncios guardados, incluidos vendidos, y permite abrir el detalle.
- Quitar desde la lista pide confirmación.
- La lista se actualiza sin recarga manual y se limpia al cerrar sesión.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
