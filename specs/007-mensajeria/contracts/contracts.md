# Contracts: Mensajería

**Feature**: `specs/007-mensajeria/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- `GET /clasify_api/usuarios/me/conversaciones`.
- `GET /clasify_api/conversaciones/:id/mensajes`.
- `POST /clasify_api/conversaciones/:id/mensajes`.
- `POST /clasify_api/anuncios/:id/mensajes`.
- `GET /clasify_api/anuncios/:id/mensajes`.
- Errores: `401`, `403`, `404`.

## UI

- La tab Mensajes exige sesión.
- La bandeja muestra anuncio, contraparte, último mensaje y no leídos.
- El hilo permite leer, cargar anteriores y enviar texto.
- Contactar desde el detalle abre o recupera la conversación.
- Los últimos mensajes del detalle solo se muestran a participantes.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
