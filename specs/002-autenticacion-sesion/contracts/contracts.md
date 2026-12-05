# Contracts: Autenticación y sesión

**Feature**: `specs/002-autenticacion-sesion/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- `POST /clasify_api/auth/register` → `201 { datos: { token, usuario } }`.
- `POST /clasify_api/auth/login` → `200 { datos: { token, usuario } }`.
- `GET /clasify_api/auth/yo` → `200 { datos: { usuario } }`.
- Errores: `400 VALIDACION`, `401 CREDENCIALES_INVALIDAS`, `401` de sesión, `409 EMAIL_DUPLICADO`.

## UI

- `/login` es la pantalla inicial sin sesión; enlace a `/registro`.
- `/registro` es pública y vuelve al login.
- Tras login/registro se abre el destino solicitado o `/tabs/anuncios`.
- El logout limpia la pila y navega al login.
- Un `401` limpia la sesión y solicita login.
- Los formularios muestran carga, errores por campo y conservan email/nombre ante fallos de conexión.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
