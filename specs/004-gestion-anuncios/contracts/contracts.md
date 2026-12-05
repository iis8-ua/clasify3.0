# Contracts: Gestión de anuncios

**Feature**: `specs/004-gestion-anuncios/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- `POST /clasify_api/anuncios` con `FormData` si hay imagen.
- `PATCH /clasify_api/anuncios/:id` con campos parciales y `FormData` si hay imagen.
- `DELETE /clasify_api/anuncios/:id` → `204`.
- `PATCH /clasify_api/anuncios/:id/estado` con `{ estado }`.
- Errores: `400 VALIDACION`, `401`, `403 SIN_PERMISOS`, `404 NO_ENCONTRADO`, `413`.

## UI

- La creación se abre desde la tab Anuncios.
- La edición solo se muestra al autor.
- Cancelar edición no envía peticiones y pide confirmación si hay cambios.
- Eliminar pide confirmación con el título y vuelve al listado.
- Cambiar a vendido pide confirmación y actualiza listado y detalle.
- Los formularios usan teclado decimal para el precio y errores junto al campo.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
