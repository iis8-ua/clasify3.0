# Contracts: Perfil público

**Feature**: `specs/008-perfil-publico/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- `GET /clasify_api/usuarios/:id`.
- `GET /clasify_api/usuarios/:id/anuncios?pagina=1&limite=20`.
- `GET /clasify_api/usuarios/:id/valoraciones?pagina=1&limite=20`.
- Errores: `401`, `404`.

## UI

- La pantalla exige sesión y se abre desde el autor, una conversación o una valoración.
- Muestra datos públicos, anuncios y valoraciones de solo lectura.
- No muestra email ni acciones de edición.
- Permite contactar y valorar según 007 y 009.
- El atrás vuelve a la pantalla de origen.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
