# Contracts: Aplicación instalable y uso sin conexión

**Feature**: `specs/010-pwa/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- No se añaden endpoints.
- La PWA usa los mismos servicios y contratos existentes.
- El service worker no cachea respuestas privadas ni tokens.

## UI

- Manifest con nombre, iconos, colores y modo independiente.
- Instalación desde el móvil y apertura en standalone.
- Pantalla de sin conexión comprensible.
- Aviso de actualización y recarga.
- Sin caché de datos privados.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
