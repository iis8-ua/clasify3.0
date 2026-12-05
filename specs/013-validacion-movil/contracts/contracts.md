# Contracts: Validación móvil y evidencias

**Feature**: `specs/013-validacion-movil/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- No se añaden endpoints.
- Se usan todos los existentes y los nuevos de 011.
- Si se modifica el backend, se ejecuta su suite de pruebas y se registra el resultado.

## UI

- No se implementa interfaz nueva.
- Se validan navegación, formularios, estados y accesibilidad.
- Se registran los resultados en `docs/validacion-p5.md`.
- Se documentan las limitaciones en el README.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
