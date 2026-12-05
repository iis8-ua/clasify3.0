# Contracts: App shell móvil de Clasify

**Feature**: `specs/001-app-shell-movil/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- No se añaden endpoints.
- Se prepara el wrapper `services/http.js` para `VITE_API_URL`, cabecera de autenticación, `204`, JSON y errores uniformes.
- El guard usa la sesión local; la validación real contra el sistema se completa en 002.

## UI

- Rutas: `/login`, `/registro`, `/tabs/anuncios`, `/tabs/favoritos`, `/tabs/mensajes`, `/tabs/perfil`, rutas hijas de detalle/formularios y 404.
- Tabs: Anuncios, Favoritos, Mensajes y Perfil.
- El botón atrás respeta la pila; en la raíz de una tab distinta de Anuncios vuelve a Anuncios.
- El tema claro/oscuro se aplica y persiste.
- Los estados base son reutilizables por todas las pantallas.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
